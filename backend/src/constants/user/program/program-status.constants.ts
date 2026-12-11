export const PROGRAM_STATUSES = [
  "preparing",
  "ready",
  "upcoming",
  "active",
  "paused",
  "completed",
  "cancelled",
] as const;
export type ProgramStatus = (typeof PROGRAM_STATUSES)[number];

export const BLOCKING_PURCHASE_STATUSES = [
  "preparing",
  "ready",
  "upcoming",
  "active",
  "paused",
] as const;
export type BlockingPurchaseStatuses =
  (typeof BLOCKING_PURCHASE_STATUSES)[number];

export const MESSAGING_ELIGIBLE_STATUSES = [
  "preparing",
  "ready",
  "upcoming",
] as const;
