import mongoose from "mongoose";
import Stripe from "stripe";
import { inject, injectable } from "inversify";

import { TYPES } from "../../../../types/types";
import { CURRENCY } from "../../../../constants/common/currency.constants";
import logger from "../../../../utils/logger";

import type { IStripeCheckoutEventHandler } from "../../../interfaces/common/stripe/IStripeCheckoutEventHandler";
import type { IPaymentRepository } from "../../../../repositories/interfaces/common/IPaymentRepository";
import type { IStripeCheckoutValidationService } from "../../../interfaces/common/stripe/IStripeCheckoutValidationService";
import type { IStripeProgramProvisioningService } from "../../../interfaces/common/stripe/IStripeProgramProvisioningService";
import type { IProgramStripeCheckoutFinancialService } from "../../../interfaces/common/stripe/IProgramStripeCheckoutFinancialService";

@injectable()
export class ProgramStripeCheckoutHandlerService implements IStripeCheckoutEventHandler {
  readonly paymentType = "nutritionist_plan" as const;

  constructor(
    @inject(TYPES.IStripeCheckoutValidationService)
    private readonly _validationService: IStripeCheckoutValidationService,

    @inject(TYPES.IStripeProgramProvisioningService)
    private readonly _programProvisioningService: IStripeProgramProvisioningService,

    @inject(TYPES.IPaymentRepository)
    private readonly _paymentRepository: IPaymentRepository,

    @inject(TYPES.IProgramStripeCheckoutFinancialService)
    private readonly _checkoutFinancialService: IProgramStripeCheckoutFinancialService,
  ) {}

  async handle(session: Stripe.Checkout.Session): Promise<void> {
    const checkoutData = await this._validationService.validate(session);

    const alreadyProcessed =
      await this._paymentRepository.existsByCheckoutSessionId(session.id);

    if (alreadyProcessed) {
      logger.warn("Duplicate Stripe checkout webhook ignored.", {
        checkoutSessionId: session.id,
      });
      return;
    }

    const amount = checkoutData.amountInPaise / 100;
    const dbSession = await mongoose.startSession();

    try {
      dbSession.startTransaction();

      const duplicatePayment =
        await this._paymentRepository.existsByCheckoutSessionId(
          session.id,
          dbSession,
        );

      if (duplicatePayment) {
        await dbSession.abortTransaction();

        logger.warn("Duplicate Stripe checkout webhook ignored.", {
          checkoutSessionId: session.id,
        });
        return;
      }

      const provisioned = await this._programProvisioningService.provision({
        userId: checkoutData.userId,
        nutritionistId: checkoutData.nutritionistId,
        planId: checkoutData.planId,
        plan: checkoutData.plan,
        amount,
        session: dbSession,
      });

      const financialResult = await this._checkoutFinancialService.process({
        checkoutSessionId: session.id,
        paymentIntentId: checkoutData.paymentIntentId,
        userId: checkoutData.userId,
        nutritionistId: checkoutData.nutritionistId,
        adminId: checkoutData.adminId,
        planId: checkoutData.planId,
        userProgramId: provisioned.userProgramId,
        planTitle: checkoutData.plan.title,
        amount,
        amountInPaise: checkoutData.amountInPaise,
        session: dbSession,
      });

      await dbSession.commitTransaction();

      logger.info("Stripe program checkout processed successfully.", {
        checkoutSessionId: session.id,
        paymentId: financialResult.paymentId.toString(),
        settlementId: financialResult.settlementId.toString(),
        userPlanId: provisioned.userPlanId.toString(),
        userProgramId: provisioned.userProgramId.toString(),
        grossAmount: amount,
        currency: CURRENCY,
      });
    } catch (error) {
      if (dbSession.inTransaction()) {
        await dbSession.abortTransaction();
      }

      logger.error("Stripe program checkout processing failed.", {
        checkoutSessionId: session.id,
        error:
          error instanceof Error
            ? {
                message: error.message,
                stack: error.stack,
              }
            : String(error),
      });

      throw error;
    } finally {
      await dbSession.endSession();
    }
  }
}
