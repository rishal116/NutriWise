import { injectable, inject } from "inversify";
import mongoose from "mongoose";

import { TYPES } from "../../../../types/types";

import type { ISettlementProcessingService } from "../../../interfaces/common/financial/ISettlementProcessingService";
import type { ISettlementRepository } from "../../../../repositories/interfaces/common/ISettlementRepository";
import type { IWalletRepository } from "../../../../repositories/interfaces/common/IWalletRepository";
import type { IUserProgramRepository } from "../../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserDayTrackingRepository } from "../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";

import { CustomError } from "../../../../utils/customError";
import { StatusCode } from "../../../../enums/statusCode.enum";
import logger from "../../../../utils/logger";

@injectable()
export class SettlementProcessingService implements ISettlementProcessingService {
  constructor(
    @inject(TYPES.ISettlementRepository)
    private readonly _settlementRepository: ISettlementRepository,

    @inject(TYPES.IWalletRepository)
    private readonly _walletRepository: IWalletRepository,

    @inject(TYPES.IUserProgramRepository)
    private readonly _userProgramRepository: IUserProgramRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly _userDayTrackingRepository: IUserDayTrackingRepository,
  ) {}

  async processEligibleSettlements(): Promise<void> {
    const settlements =
      await this._settlementRepository.findByStatus("pending");

    for (const settlement of settlements) {
      try {
        if (settlement.source.type !== "nutritionist_program") {
          continue;
        }

        await this.processSettlement(settlement._id.toString());
      } catch (error) {
        logger.error(
          `Failed to process settlement ${settlement._id.toString()}`,
          error,
        );
      }
    }
  }

  async processSettlement(settlementId: string): Promise<void> {
    const session = await mongoose.startSession();

    try {
      session.startTransaction();

      const settlement = await this._settlementRepository.findById(
        settlementId,
        session,
      );

      if (!settlement) {
        throw new CustomError("Settlement not found", StatusCode.NOT_FOUND);
      }

      if (settlement.status !== "pending") {
        await session.abortTransaction();
        return;
      }

      if (settlement.source.type !== "nutritionist_program") {
        throw new CustomError(
          "Unsupported settlement source",
          StatusCode.BAD_REQUEST,
        );
      }

      const userProgramId = settlement.source.referenceId;

      const userProgram = await this._userProgramRepository.findById(
        userProgramId,
        session,
      );

      if (!userProgram) {
        throw new CustomError("User program not found", StatusCode.NOT_FOUND);
      }

      if (userProgram.status !== "completed") {
        await session.abortTransaction();
        return;
      }

      const completedDays = await this._userDayTrackingRepository.find(
        {
          userProgramId,
          status: "completed",
        },
        session,
      );

      const allDaysCompleted =
        completedDays.length === userProgram.durationDays &&
        completedDays.every(
          (day) =>
            day.dayNumber >= 1 && day.dayNumber <= userProgram.durationDays,
        );

      if (!allDaysCompleted) {
        throw new CustomError(
          "All program days must be completed before settlement",
          StatusCode.BAD_REQUEST,
        );
      }

      const nutritionistId = settlement.recipient.referenceId;

      if (settlement.recipient.type !== "nutritionist" || !nutritionistId) {
        throw new CustomError(
          "Invalid settlement recipient",
          StatusCode.BAD_REQUEST,
        );
      }

      const adminWallets = await this._walletRepository.find(
        {
          ownerType: "admin",
          isActive: true,
        },
        session,
      );

      if (adminWallets.length !== 1) {
        throw new CustomError(
          "Platform admin wallet must exist exactly once",
          StatusCode.INTERNAL_SERVER_ERROR,
        );
      }

      const adminWallet = adminWallets[0];

      const nutritionistWallet = await this._walletRepository.findOrCreate(
        nutritionistId.toString(),
        "nutritionist",
        session,
      );

      // The completed program's unrefunded value is eligible for earnings.
      const earnedAmountInPaise =
        settlement.grossAmountInPaise - settlement.refundedAmountInPaise;

      if (!Number.isFinite(earnedAmountInPaise) || earnedAmountInPaise <= 0) {
        throw new CustomError(
          "Invalid settlement earnings",
          StatusCode.BAD_REQUEST,
        );
      }

      const commissionAmountInPaise = Math.round(
        (earnedAmountInPaise * settlement.commissionRate) / 100,
      );

      const nutritionistAmountInPaise =
        earnedAmountInPaise - commissionAmountInPaise;

      const earnedAmountInRupees = earnedAmountInPaise / 100;
      const commissionAmountInRupees = commissionAmountInPaise / 100;
      const nutritionistAmountInRupees = nutritionistAmountInPaise / 100;

      // Claim the settlement to prevent concurrent processing.
      const claimed = await this._settlementRepository.updateOne(
        {
          _id: settlement._id,
          status: "pending",
        },
        {
          $set: {
            status: "processing",
          },
        },
        session,
      );

      if (claimed !== 1) {
        await session.abortTransaction();
        return;
      }

      // Release the earned amount from admin escrow.
      await this._walletRepository.debitEscrow(
        adminWallet._id.toString(),
        earnedAmountInRupees,
        session,
      );

      // Credit the nutritionist's internal wallet.
      await this._walletRepository.credit(
        nutritionistWallet._id.toString(),
        nutritionistAmountInRupees,
        session,
      );

      // Credit the platform's commission to the admin wallet.
      if (commissionAmountInPaise > 0) {
        await this._walletRepository.credit(
          adminWallet._id.toString(),
          commissionAmountInRupees,
          session,
        );
      }

      const updatedSettlement = await this._settlementRepository.updateById(
        settlement._id,
        {
          $set: {
            earnedAmountInPaise,
            commissionAmountInPaise,
            recipientAmountInPaise: nutritionistAmountInPaise,
            payableAmountInPaise: nutritionistAmountInPaise,
            status: "settled",
            settledAt: new Date(),
          },
        },
        session,
      );

      if (!updatedSettlement) {
        throw new CustomError(
          "Failed to update settlement",
          StatusCode.INTERNAL_SERVER_ERROR,
        );
      }

      await session.commitTransaction();

      logger.info(`Program settlement completed: ${settlement._id.toString()}`);
    } catch (error) {
      if (session.inTransaction()) {
        await session.abortTransaction();
      }

      logger.error(`Settlement processing failed: ${settlementId}`, error);

      throw error;
    } finally {
      await session.endSession();
    }
  }
}
