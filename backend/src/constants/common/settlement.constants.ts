export const SETTLEMENT_STATUSES = [
  "pending",
  "processing",
  "partially_settled",
  "settled",
  "cancelled",
  "on_hold",
] as const;

export type SettlementStatus = (typeof SETTLEMENT_STATUSES)[number];

export const SETTLEMENT_SOURCE_TYPES = [
  "nutritionist_program",
  "session_registration",
  "platform_subscription",
  "challenge",
] as const;

export type SettlementSourceType =
  (typeof SETTLEMENT_SOURCE_TYPES)[number];

export const SETTLEMENT_RECIPIENT_TYPES = [
  "nutritionist",
  "platform",
] as const;

export type SettlementRecipientType =
  (typeof SETTLEMENT_RECIPIENT_TYPES)[number];