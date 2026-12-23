export const FINANCIAL_TRANSACTION_TYPES = [
  "refund",
  "payout",
  "adjustment",
] as const;

export type FinancialTransactionType =
  (typeof FINANCIAL_TRANSACTION_TYPES)[number];

export const FINANCIAL_TRANSACTION_STATUSES = [
  "pending",
  "processing",
  "succeeded",
  "failed",
  "cancelled",
] as const;

export type FinancialTransactionStatus =
  (typeof FINANCIAL_TRANSACTION_STATUSES)[number];

export const FINANCIAL_TRANSACTION_INITIATORS = ["admin", "system"] as const;

export type FinancialTransactionInitiator =
  (typeof FINANCIAL_TRANSACTION_INITIATORS)[number];

export const FINANCIAL_TRANSACTION_RECIPIENT_TYPES = [
  "user",
  "nutritionist",
  "platform",
] as const;

export type FinancialTransactionRecipientType =
  (typeof FINANCIAL_TRANSACTION_RECIPIENT_TYPES)[number];
