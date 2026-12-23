
import { inject, injectable } from "inversify";

import { TYPES } from "../../../types/types";
import { CURRENCY } from "../../../constants/common/currency.constants";

import type { ISettlementRepository } from "../../../repositories/interfaces/common/ISettlementRepository";
import type { IPlatformFinancialSettingsService } from "../../interfaces/admin/IPlatformFinancialSettingsService";
import type { IStripeSettlementService } from "../../interfaces/admin/IStripeSettlementService";
import type { CreateStripeSettlementDTO } from "../../../dtos/common/stripe/stripe-settlement.dto";

import { CustomError } from "../../../utils/customError";
import { StatusCode } from "../../../enums/statusCode.enum";
import logger from "../../../utils/logger";

@injectable()
export class StripeSettlementService implements IStripeSettlementService {
  constructor(
    @inject(TYPES.ISettlementRepository)
    private readonly _settlementRepository: ISettlementRepository,

    @inject(TYPES.IPlatformFinancialSettingsService)
    private readonly _platformFinancialSettingsService: IPlatformFinancialSettingsService,
  ) {}

  async createInitialSettlement(data: CreateStripeSettlementDTO) {
    const {
      paymentId,
      payerId,
      source,
      recipient,
      grossAmountInPaise,
      session,
    } = data;

    if (
      !Number.isSafeInteger(grossAmountInPaise) ||
      grossAmountInPaise <= 0
    ) {
      throw new CustomError(
        "Invalid settlement gross amount.",
        StatusCode.BAD_REQUEST,
      );
    }

    const existingSettlement =
      await this._settlementRepository.findByPaymentId(paymentId, session);

    if (existingSettlement) {
      const isSameSource =
        existingSettlement.source.type === source.type &&
        existingSettlement.source.referenceId.toString() ===
          source.referenceId.toString();

      const isSameRecipient =
        existingSettlement.recipient.type === recipient.type &&
        existingSettlement.recipient.referenceId?.toString() ===
          recipient.referenceId?.toString();

      if (!isSameSource || !isSameRecipient) {
        throw new CustomError(
          "A settlement already exists for a different source or recipient.",
          StatusCode.CONFLICT,
        );
      }

      return existingSettlement._id;
    }

    const commissionRate =
      await this._platformFinancialSettingsService.getDefaultCommissionRate();

    const settlement = await this._settlementRepository.create(
      {
        paymentId,
        payerId,
        source,
        recipient,
        currency: CURRENCY,
        grossAmountInPaise,
        earnedAmountInPaise: 0,
        commissionRate,
        commissionAmountInPaise: 0,
        recipientAmountInPaise: 0,
        refundAmountInPaise: 0,
        refundedAmountInPaise: 0,
        payableAmountInPaise: 0,
        paidOutAmountInPaise: 0,
        status: "pending",
        eligibleAt: null,
        settledAt: null,
      },
      session,
    );

    logger.info("Initial settlement created.", {
      settlementId: settlement._id.toString(),
      paymentId: paymentId.toString(),
      sourceType: source.type,
      sourceId: source.referenceId.toString(),
      recipientType: recipient.type,
      grossAmountInPaise,
      commissionRate,
    });

    return settlement._id;
  }
}
