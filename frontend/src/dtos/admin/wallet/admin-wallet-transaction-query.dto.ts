import {
  WalletTransactionReason,
  WalletTransactionType,
} from "@/constants/common/wallet-transaction.constants";
import { UserWalletTransactionStatus } from "@/dtos/user/payment/user-wallet-transaction.dto";

export interface AdminWalletTransactionQueryDTO {
  walletId: string;
  search?: string;
  type?: WalletTransactionType;
  reason?: WalletTransactionReason;
  status?: UserWalletTransactionStatus;
  sortBy?: "createdAt" | "amount";
  sortOrder?: "asc" | "desc";
  cursor?: string;
  limit?: number;
}
