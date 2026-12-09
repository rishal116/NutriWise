import type Stripe from "stripe";
import type { ProgramRecoveryStripeCheckoutData } from "../../../../dtos/payment/program-recovery-stripe-checkout.dto";

export interface IProgramRecoveryStripeCheckoutValidationService {
  validate(
    session: Stripe.Checkout.Session,
  ): Promise<ProgramRecoveryStripeCheckoutData>;
}
