export interface IProgramRecoveryService {
  createRecoveryCheckout(
    userId: string,
    programId: string,
  ): Promise<{ checkoutUrl: string; recoveryRequestId: string }>;
}
