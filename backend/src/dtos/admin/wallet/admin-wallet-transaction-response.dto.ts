import {
  WalletTransactionReason,
  WalletTransactionType,
  WalletTxnStatus,
} from "../../../constants/common/wallet-transaction.constants";

export class AdminWalletTransactionResponseDTO {
  id!: string;
  walletId!: string;
  amount!: number;
  type!: WalletTransactionType;
  reason!: WalletTransactionReason;
  balanceBefore!: number;
  balanceAfter!: number;
  referenceId!: string;
  status!: WalletTxnStatus;
  createdAt!: Date;
}
