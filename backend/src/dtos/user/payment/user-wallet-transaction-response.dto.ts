import { WalletTransactionReason, WalletTransactionType, WalletTxnStatus } from "../../../constants/common/wallet-transaction.constants";

export class UserWalletTransactionResponseDTO {
  id!: string;
  amount!: number;
  type!: WalletTransactionType;
  reason!: WalletTransactionReason;
  balanceBefore!: number;
  balanceAfter!: number;
  referenceId!: string;
  status!: WalletTxnStatus;
  createdAt!: Date;
}
