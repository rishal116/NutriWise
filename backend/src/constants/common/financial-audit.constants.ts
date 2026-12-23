export const FINANCIAL_AUDIT_ACTIONS = [
  "transaction_created",
  "transaction_processing",
  "transaction_succeeded",
  "transaction_failed",
  "transaction_cancelled",
  "settlement_created",
  "settlement_updated",
  "settlement_held",
  "settlement_released",
  "wallet_credited",
  "wallet_debited",
] as const;

export type FinancialAuditAction = (typeof FINANCIAL_AUDIT_ACTIONS)[number];

export const FINANCIAL_AUDIT_ACTOR_TYPES = ["admin", "system"] as const;

export type FinancialAuditActorType =
  (typeof FINANCIAL_AUDIT_ACTOR_TYPES)[number];
