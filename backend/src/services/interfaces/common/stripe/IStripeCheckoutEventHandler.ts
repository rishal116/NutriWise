import type Stripe from "stripe";

export type StripePaymentType =
  | "nutritionist_plan"
  | "session_registration"
  | "program_recovery";

export interface IStripeCheckoutEventHandler {
  readonly paymentType: StripePaymentType;

  handle(session: Stripe.Checkout.Session): Promise<void>;
}
