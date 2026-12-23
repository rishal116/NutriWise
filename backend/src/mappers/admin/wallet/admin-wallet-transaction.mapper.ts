import type { IWalletTransaction } from "../../../models/walletTransaction.model";
import type { AdminWalletTransactionResponseDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-response.dto";

export class AdminWalletTransactionMapper {
  static toWalletTransactionDTO(
    transaction: IWalletTransaction & {
      _id: import("mongoose").Types.ObjectId;
    },
  ): AdminWalletTransactionResponseDTO {
    return {
      id: transaction._id.toString(),
      walletId: transaction.walletId.toString(),
      amount: transaction.amount,
      type: transaction.type,
      reason: transaction.reason,
      balanceBefore: transaction.balanceBefore,
      balanceAfter: transaction.balanceAfter,
      referenceId: transaction.referenceId,
      status: transaction.status,
      createdAt: transaction.createdAt,
    };
  }
}
