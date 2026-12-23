import { inject, injectable } from "inversify";
import mongoose, { Types } from "mongoose";
import type Stripe from "stripe";
import { TYPES } from "../../../../types/types";
import logger from "../../../../utils/logger";
import type { IStripeCheckoutEventHandler } from "../../../interfaces/common/stripe/IStripeCheckoutEventHandler";
import type { IProgramRecoveryStripeCheckoutValidationService } from "../../../interfaces/common/stripe/IProgramRecoveryStripeCheckoutValidationService";
import type { IProgramRecoveryActivationService } from "../../../interfaces/user/program/IProgramRecoveryActivationService";
import type { IProgramRecoveryRequestRepository } from "../../../../repositories/interfaces/user/program/IProgramRecoveryRequestRepository";
import type { IPaymentRepository } from "../../../../repositories/interfaces/common/IPaymentRepository";
import {
  PAYMENT_PROVIDERS,
  type PaymentMethod,
} from "../../../../constants/common/payment.constants";
import { CURRENCY } from "../../../../constants/common/currency.constants";
import type { IWalletRepository } from "../../../../repositories/interfaces/common/IWalletRepository";
import { getAdminId } from "../../../../utils/get-admin-id";

@injectable()
export class ProgramRecoveryStripeCheckoutHandlerService implements IStripeCheckoutEventHandler {
  readonly paymentType = "program_recovery" as const;

  constructor(
    @inject(TYPES.IProgramRecoveryStripeCheckoutValidationService)
    private readonly validationService: IProgramRecoveryStripeCheckoutValidationService,

    @inject(TYPES.IProgramRecoveryRequestRepository)
    private readonly recoveryRequestRepository: IProgramRecoveryRequestRepository,

    @inject(TYPES.IPaymentRepository)
    private readonly paymentRepository: IPaymentRepository,

    @inject(TYPES.IProgramRecoveryActivationService)
    private readonly activationService: IProgramRecoveryActivationService,

    @inject(TYPES.IWalletRepository)
    private readonly walletRepository: IWalletRepository,
  ) {}

  async handle(session: Stripe.Checkout.Session): Promise<void> {
    const checkoutSessionId = session.id;

    const existingPayment =
      await this.paymentRepository.existsByCheckoutSessionId(checkoutSessionId);

    if (existingPayment) {
      logger.info(
        `Program recovery payment already processed: ${checkoutSessionId}`,
      );
      return;
    }

    const checkoutData = await this.validationService.validate(session);
    const dbSession = await mongoose.startSession();

    try {
      await dbSession.withTransaction(async () => {
        const paymentExists =
          await this.paymentRepository.existsByCheckoutSessionId(
            checkoutSessionId,
            dbSession,
          );

        if (paymentExists) {
          return;
        }

        const recoveryRequest = await this.recoveryRequestRepository.findById(
          checkoutData.recoveryRequestId,
          dbSession,
        );

        if (!recoveryRequest) {
          throw new Error("Program recovery request not found.");
        }

        if (recoveryRequest.status !== "payment_pending") {
          throw new Error(
            `Recovery request cannot be paid from status: ${recoveryRequest.status}`,
          );
        }

        await this.paymentRepository.create(
          {
            buyerId: new Types.ObjectId(checkoutData.userId),
            itemType: "program_recovery",
            itemId: new Types.ObjectId(checkoutData.recoveryRequestId),
            itemSnapshot: {
              title: "Program Day Recovery",
            },
            provider: PAYMENT_PROVIDERS[0],
            paymentMethod: this.getPaymentMethod(session),
            status: "paid",
            amount: checkoutData.amountInPaise / 100,
            refundedAmount: 0,
            currency: CURRENCY,
            providerReferences: {
              checkoutId: checkoutData.checkoutSessionId,
              transactionId: checkoutData.paymentIntentId,
            },
          },
          dbSession,
        );

        const adminWallet = await this.walletRepository.findOrCreate(
          getAdminId(),
          "admin",
          dbSession,
        );

        await this.walletRepository.credit(
          adminWallet._id.toString(),
          checkoutData.amountInPaise / 100,
          dbSession,
        );

        const updated = await this.recoveryRequestRepository.updateOne(
          {
            _id: new Types.ObjectId(checkoutData.recoveryRequestId),
            status: "payment_pending",
          },
          {
            $set: {
              status: "paid",
              processedAt: new Date(),
            },
          },
          dbSession,
        );

        if (updated !== 1) {
          throw new Error(
            "Unable to update the program recovery payment status.",
          );
        }

        await this.activationService.activate(
          checkoutData.recoveryRequestId,
          dbSession,
        );
      });

      logger.info(
        `Program recovery payment and activation completed: ${checkoutSessionId}`,
      );
    } catch (error) {
      logger.error("Program recovery checkout handling failed", {
        checkoutSessionId,
        error,
      });

      throw error;
    } finally {
      await dbSession.endSession();
    }
  }

  private getPaymentMethod(session: Stripe.Checkout.Session): PaymentMethod {
    const paymentMethod = session.payment_method_types?.[0];

    switch (paymentMethod) {
      case "card":
      case "upi":
      case "netbanking":
      case "wallet":
        return paymentMethod;

      default:
        return "other";
    }
  }
}
