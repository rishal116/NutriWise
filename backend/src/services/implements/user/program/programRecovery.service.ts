import { inject, injectable } from "inversify";

import { TYPES } from "../../../../types/types";
import { PROGRAM_RECOVERY_CONFIG } from "../../../../configs/program-recovery.config";
import type { IUserProgramRepository } from "../../../../repositories/interfaces/user/program/IUserProgramRepository";
import type { IUserDayTrackingRepository } from "../../../../repositories/interfaces/user/tracking/IUserDayTrackingRepository";
import type { IProgramRecoveryRequestRepository } from "../../../../repositories/interfaces/user/program/IProgramRecoveryRequestRepository";
import type { IStripeService } from "../../../interfaces/common/stripe/IStripeService";
import type { IProgramRecoveryService } from "../../../interfaces/user/program/IProgramRecoveryService";
import { CustomError } from "../../../../utils/customError";
import { StatusCode } from "../../../../enums/statusCode.enum";
import { toObjectId } from "../../../../utils/object-id.util";

@injectable()
export class ProgramRecoveryService implements IProgramRecoveryService {
  constructor(
    @inject(TYPES.IUserProgramRepository)
    private readonly userProgramRepository: IUserProgramRepository,

    @inject(TYPES.IUserDayTrackingRepository)
    private readonly userDayTrackingRepository: IUserDayTrackingRepository,

    @inject(TYPES.IProgramRecoveryRequestRepository)
    private readonly recoveryRequestRepository: IProgramRecoveryRequestRepository,

    @inject(TYPES.IStripeService)
    private readonly stripeService: IStripeService,
  ) {}

  async createRecoveryCheckout(
    userId: string,
    programId: string,
  ): Promise<{ checkoutUrl: string; recoveryRequestId: string }> {
    const userObjectId = toObjectId(userId, "User ID");
    const programObjectId = toObjectId(programId, "Program ID");

    const program = await this.userProgramRepository.findByIdAndUser(
      userObjectId.toString(),
      programObjectId.toString(),
    );

    if (!program) {
      throw new CustomError("Program not found", StatusCode.NOT_FOUND);
    }

    if (program.status !== "paused") {
      throw new CustomError(
        "Only paused programs can be recovered",
        StatusCode.BAD_REQUEST,
      );
    }

    const missedTracking = await this.userDayTrackingRepository.findOne({
      userProgramId: programObjectId,
      status: "missed",
    });

    if (!missedTracking) {
      throw new CustomError(
        "No missed program day requires recovery",
        StatusCode.BAD_REQUEST,
      );
    }

    const existingRequests =
      await this.recoveryRequestRepository.findByUserProgramDayId(
        missedTracking.userProgramDayId.toString(),
      );

    const activeStatuses = [
      "pending",
      "approved",
      "payment_pending",
      "paid",
    ] as const;

    const activeRequest = existingRequests.some((request) =>
      activeStatuses.includes(
        request.status as (typeof activeStatuses)[number],
      ),
    );

    if (activeRequest) {
      throw new CustomError(
        "A recovery request already exists for this missed day",
        StatusCode.CONFLICT,
      );
    }

    const activeRecoveryKey = `${programObjectId.toString()}:${missedTracking.userProgramDayId.toString()}`;

    let recoveryRequest;

    try {
      recoveryRequest = await this.recoveryRequestRepository.create({
        userId: userObjectId,
        userProgramId: programObjectId,
        userProgramDayId: missedTracking.userProgramDayId,
        type: "paid",
        status: "payment_pending",
        extensionDays: PROGRAM_RECOVERY_CONFIG.extensionDays,
        activeRecoveryKey,
      });
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === 11000
      ) {
        throw new CustomError(
          "A recovery request already exists for this missed day",
          StatusCode.CONFLICT,
        );
      }

      throw error;
    }

    const recoveryRequestId = recoveryRequest._id.toString();

    try {
      const checkoutUrl = await this.stripeService.createCheckoutSession({
        title: "Program Day Recovery",
        description: `Recovery for program day ${missedTracking.dayNumber}`,
        amount: PROGRAM_RECOVERY_CONFIG.feeInr,
        successUrl: `${process.env.FRONTEND_URL}/programs/recovery/success?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${process.env.FRONTEND_URL}/programs/recovery/cancel`,
        metadata: {
          paymentType: "program_recovery",
          recoveryRequestId,
          userId: userObjectId.toString(),
          userProgramId: programObjectId.toString(),
          userProgramDayId: missedTracking.userProgramDayId.toString(),
        },
      });

      return {
        checkoutUrl,
        recoveryRequestId,
      };
    } catch (error) {
      await this.recoveryRequestRepository.updateOne(
        {
          _id: recoveryRequest._id,
          status: "payment_pending",
        },
        {
          $set: { status: "expired" },
          $unset: { activeRecoveryKey: 1 },
        },
      );

      throw error;
    }
  }
}
