import { inject, injectable } from "inversify";

import { TYPES } from "../../../../types/types";
import { CURRENCY } from "../../../../constants/common/currency.constants";

import type { IPaymentRepository } from "../../../../repositories/interfaces/common/IPaymentRepository";
import type { IWalletRepository } from "../../../../repositories/interfaces/common/IWalletRepository";
import type { IFinancialAuditLogRepository } from "../../../../repositories/interfaces/common/IFinancialAuditLogRepository";
import type { IStripeSettlementService } from "../../../interfaces/admin/IStripeSettlementService";
import type { IProgramStripeCheckoutFinancialService } from "../../../interfaces/common/stripe/IProgramStripeCheckoutFinancialService";
import type { ProcessProgramCheckoutFinancialDTO } from "../../../../dtos/common/stripe/program-stripe-checkout-financial.dto";

@injectable()
export class ProgramStripeCheckoutFinancialService implements IProgramStripeCheckoutFinancialService {
  constructor(
    @inject(TYPES.IPaymentRepository)
    private readonly _paymentRepository: IPaymentRepository,

    @inject(TYPES.IWalletRepository)
    private readonly _walletRepository: IWalletRepository,

    @inject(TYPES.IStripeSettlementService)
    private readonly _settlementService: IStripeSettlementService,

    @inject(TYPES.IFinancialAuditLogRepository)
    private readonly _financialAuditLogRepository: IFinancialAuditLogRepository,
  ) {}

  async process(data: ProcessProgramCheckoutFinancialDTO): Promise<{
    paymentId: import("mongoose").Types.ObjectId;
    settlementId: import("mongoose").Types.ObjectId;
  }> {
    const {
      checkoutSessionId,
      paymentIntentId,
      userId,
      nutritionistId,
      adminId,
      planId,
      userProgramId,
      planTitle,
      amount,
      amountInPaise,
      session,
    } = data;

    const payment = await this._paymentRepository.create(
      {
        buyerId: userId,
        sellerId: nutritionistId,
        itemType: "nutritionist_plan",
        itemId: planId,
        provider: "stripe",
        status: "paid",
        amount,
        currency: CURRENCY,
        providerReferences: {
          checkoutId: checkoutSessionId,
          transactionId: paymentIntentId,
        },
        itemSnapshot: {
          title: planTitle,
        },
      },
      session,
    );

    const settlementId = await this._settlementService.createInitialSettlement({
      paymentId: payment._id,
      payerId: userId,
      source: {
        type: "nutritionist_program",
        referenceId: userProgramId,
      },
      recipient: {
        type: "nutritionist",
        referenceId: nutritionistId,
      },
      grossAmountInPaise: amountInPaise,
      session,
    });

    const adminWallet = await this._walletRepository.findOrCreate(
      adminId.toString(),
      "admin",
      session,
    );

    await this._walletRepository.creditEscrow(
      adminWallet._id.toString(),
      amount,
      session,
    );

    await this._financialAuditLogRepository.create(
      {
        action: "settlement_created",
        actorType: "system",
        actorId: null,
        paymentId: payment._id,
        settlementId,
        description:
          "Initial settlement created for a successful program purchase.",
        newState: {
          status: "pending",
          grossAmountInPaise: amountInPaise,
          currency: CURRENCY,
        },
      },
      session,
    );

    await this._financialAuditLogRepository.create(
      {
        action: "wallet_credited",
        actorType: "system",
        actorId: null,
        paymentId: payment._id,
        settlementId,
        walletId: adminWallet._id,
        description:
          "Admin escrow wallet credited for a successful program purchase.",
        newState: {
          escrowCreditedAmount: amount,
          currency: CURRENCY,
        },
      },
      session,
    );

    return {
      paymentId: payment._id,
      settlementId,
    };
  }
}
