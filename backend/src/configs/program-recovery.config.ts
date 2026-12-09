const recoveryFeeInr = Number(process.env.PROGRAM_RECOVERY_FEE_INR);

if (!Number.isFinite(recoveryFeeInr) || recoveryFeeInr <= 0) {
  throw new Error(
    "PROGRAM_RECOVERY_FEE_INR must be configured with a valid positive amount.",
  );
}

export const PROGRAM_RECOVERY_CONFIG = {
  feeInr: recoveryFeeInr,
  currency: "inr",
  extensionDays: 1,
} as const;