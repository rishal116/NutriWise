export interface ProgramRecoveryStripeCheckoutData {
  recoveryRequestId: string;
  userId: string;
  userProgramId: string;
  userProgramDayId: string;
  paymentIntentId: string;
  checkoutSessionId: string;
  amountInPaise: number;
  currency: "inr";
}