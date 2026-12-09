export const PROGRAM_RECOVERY_STATUSES = [
  "pending",
  "approved",
  "payment_pending",
  "paid",
  "activated",
  "rejected",
  "cancelled",
  "expired",
] as const;

export type ProgramRecoveryStatus = (typeof PROGRAM_RECOVERY_STATUSES)[number];

export const PROGRAM_RECOVERY_TYPES = ["complimentary", "paid"] as const;

export type ProgramRecoveryType = (typeof PROGRAM_RECOVERY_TYPES)[number];
