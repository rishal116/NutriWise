import {
  WalletTransactionReason,
  WalletTransactionType,
} from "@/constants/common/wallet-transaction.constants";
import { UserWalletTransactionStatus } from "@/dtos/user/payment/user-wallet-transaction.dto";

export interface AdminWalletTransactionDTO {
  id: string;
  walletId: string;
  amount: number;
  type: WalletTransactionType;
  reason: WalletTransactionReason;
  balanceBefore: number;
  balanceAfter: number;
  referenceId: string;
  status: UserWalletTransactionStatus;
  createdAt: string;
}
