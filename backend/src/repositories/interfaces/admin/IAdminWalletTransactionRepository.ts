import type { IWalletTransaction } from "../../../models/walletTransaction.model";
import type { AdminWalletTransactionQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-query.dto";
import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";

export interface IAdminWalletTransactionRepository {
  findAllAdminWalletTransactions(
    filters: AdminWalletTransactionQueryDTO,
  ): Promise<CursorPaginationResult<IWalletTransaction>>;
}
