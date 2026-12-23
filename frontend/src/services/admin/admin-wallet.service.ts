import { clientApi } from "@/lib/axios/clientApi";
import { ADMIN_WALLET_ROUTES } from "@/routes/admin";

import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";
import type { InfiniteScrollResponseDTO } from "@/dtos/common/infinite-scroll-response.dto";
import { AdminWalletQueryDTO } from "@/dtos/admin/wallet/admin-wallet-query.dto";
import { AdminWalletDTO } from "@/dtos/admin/wallet/admin-wallet.dto";

export const adminWalletService = {
  async getWallets(
    filters: AdminWalletQueryDTO = {},
  ): Promise<ApiResponseDTO<InfiniteScrollResponseDTO<AdminWalletDTO>>> {
    const response = await clientApi.get<
      ApiResponseDTO<InfiniteScrollResponseDTO<AdminWalletDTO>>
    >(ADMIN_WALLET_ROUTES.LIST, { params: filters });

    return response.data;
  },

  async getWalletById(
    walletId: string,
  ): Promise<ApiResponseDTO<AdminWalletDTO>> {
    const response = await clientApi.get<ApiResponseDTO<AdminWalletDTO>>(
      ADMIN_WALLET_ROUTES.DETAILS(walletId),
    );

    return response.data;
  },
};
