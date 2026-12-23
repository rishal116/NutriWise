export const WALLET_TRANSACTION_TYPES = ["credit", "debit"] as const;

export type WalletTransactionType = (typeof WALLET_TRANSACTION_TYPES)[number];

export const WALLET_TRANSACTION_REASONS = [
  "plan_purchase",
  "refund",
  "withdrawal",
  "top_up",
] as const;

export type WalletTransactionReason =
  (typeof WALLET_TRANSACTION_REASONS)[number];

export const WALLET_TXN_STATUSES = ["pending", "success", "failed"] as const;

export type WalletTxnStatus = (typeof WALLET_TXN_STATUSES)[number];
