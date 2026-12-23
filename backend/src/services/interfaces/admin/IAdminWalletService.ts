import type { AdminWalletQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-query.dto";
import type { AdminWalletResponseDTO } from "../../../dtos/admin/wallet/admin-wallet-response.dto";
import type { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";

export interface IAdminWalletService {
  getWallets(
    filters: AdminWalletQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<AdminWalletResponseDTO>>;

  getWalletById(walletId: string): Promise<AdminWalletResponseDTO>;
}
