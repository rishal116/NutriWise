import { inject, injectable } from "inversify";
import type Stripe from "stripe";

import { TYPES } from "../../../../types/types";
import { PROGRAM_RECOVERY_CONFIG } from "../../../../configs/program-recovery.config";

import type { IProgramRecoveryStripeCheckoutValidationService } from "../../../interfaces/common/stripe/IProgramRecoveryStripeCheckoutValidationService";
import type { IProgramRecoveryRequestRepository } from "../../../../repositories/interfaces/user/program/IProgramRecoveryRequestRepository";

import type { ProgramRecoveryStripeCheckoutData } from "../../../../dtos/payment/program-recovery-stripe-checkout.dto";

import { CustomError } from "../../../../utils/customError";
import { StatusCode } from "../../../../enums/statusCode.enum";

@injectable()
export class ProgramRecoveryStripeCheckoutValidationService implements IProgramRecoveryStripeCheckoutValidationService {
  constructor(
    @inject(TYPES.IProgramRecoveryRequestRepository)
    private readonly recoveryRequestRepository: IProgramRecoveryRequestRepository,
  ) {}

  async validate(
    session: Stripe.Checkout.Session,
  ): Promise<ProgramRecoveryStripeCheckoutData> {
    const metadata = session.metadata;

    if (
      metadata?.paymentType !== "program_recovery" ||
      !metadata.recoveryRequestId ||
      !metadata.userId ||
      !metadata.userProgramId ||
      !metadata.userProgramDayId
    ) {
      throw new CustomError(
        "Invalid program recovery checkout metadata",
        StatusCode.BAD_REQUEST,
      );
    }

    if (
      session.mode !== "payment" ||
      session.status !== "complete" ||
      session.payment_status !== "paid"
    ) {
      throw new CustomError(
        "Program recovery checkout has not been successfully completed",
        StatusCode.BAD_REQUEST,
      );
    }

    if (session.currency?.toLowerCase() !== PROGRAM_RECOVERY_CONFIG.currency) {
      throw new CustomError(
        "Invalid program recovery payment currency",
        StatusCode.BAD_REQUEST,
      );
    }

    const expectedAmountInPaise = Math.round(
      PROGRAM_RECOVERY_CONFIG.feeInr * 100,
    );

    if (
      session.amount_total === null ||
      session.amount_total !== expectedAmountInPaise
    ) {
      throw new CustomError(
        "Program recovery payment amount does not match",
        StatusCode.BAD_REQUEST,
      );
    }

    const paymentIntent = session.payment_intent;

    const paymentIntentId =
      typeof paymentIntent === "string" ? paymentIntent : paymentIntent?.id;

    if (!paymentIntentId) {
      throw new CustomError(
        "Payment intent was not found",
        StatusCode.BAD_REQUEST,
      );
    }

    const recoveryRequest = await this.recoveryRequestRepository.findById(
      metadata.recoveryRequestId,
    );

    if (!recoveryRequest) {
      throw new CustomError(
        "Program recovery request not found",
        StatusCode.NOT_FOUND,
      );
    }

    if (
      recoveryRequest.userId.toString() !== metadata.userId ||
      recoveryRequest.userProgramId.toString() !== metadata.userProgramId ||
      recoveryRequest.userProgramDayId.toString() !== metadata.userProgramDayId
    ) {
      throw new CustomError(
        "Recovery checkout metadata does not match the recovery request",
        StatusCode.BAD_REQUEST,
      );
    }

    if (recoveryRequest.status !== "payment_pending") {
      throw new CustomError(
        "This recovery request is not awaiting payment",
        StatusCode.CONFLICT,
      );
    }

    return {
      recoveryRequestId: recoveryRequest._id.toString(),
      userId: recoveryRequest.userId.toString(),
      userProgramId: recoveryRequest.userProgramId.toString(),
      userProgramDayId: recoveryRequest.userProgramDayId.toString(),
      paymentIntentId,
      checkoutSessionId: session.id,
      amountInPaise: session.amount_total,
      currency: PROGRAM_RECOVERY_CONFIG.currency,
    };
  }
}
