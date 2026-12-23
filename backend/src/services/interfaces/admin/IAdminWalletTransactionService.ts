import type { AdminWalletTransactionQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-query.dto";
import type { AdminWalletTransactionResponseDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-response.dto";
import type { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";

export interface IAdminWalletTransactionService {
  getWalletTransactions(
    filters: AdminWalletTransactionQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<AdminWalletTransactionResponseDTO>>;
}
