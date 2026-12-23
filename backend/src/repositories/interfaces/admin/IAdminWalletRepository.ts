import type { IWallet } from "../../../models/wallet.model";
import type { AdminWalletQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-query.dto";
import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import { IBaseRepository } from "../common/IBaseRepository";

export interface IAdminWalletRepository extends IBaseRepository<IWallet> {
  findAllAdminWallets(
    filters: AdminWalletQueryDTO,
  ): Promise<CursorPaginationResult<IWallet>>;
}
