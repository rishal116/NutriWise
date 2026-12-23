import { clientApi } from "@/lib/axios/clientApi";
import { ADMIN_WALLET_TRANSACTION_ROUTES } from "@/routes/admin";

import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";
import type { InfiniteScrollResponseDTO } from "@/dtos/common/infinite-scroll-response.dto";
import { AdminWalletTransactionQueryDTO } from "@/dtos/admin/wallet/admin-wallet-transaction-query.dto";
import { AdminWalletTransactionDTO } from "@/dtos/admin/wallet/admin-wallet-transaction.dto";

export const adminWalletTransactionService = {
  async getWalletTransactions(
    walletId: string,
    filters: Omit<AdminWalletTransactionQueryDTO, "walletId"> = {},
  ): Promise<
    ApiResponseDTO<InfiniteScrollResponseDTO<AdminWalletTransactionDTO>>
  > {
    const response = await clientApi.get<
      ApiResponseDTO<InfiniteScrollResponseDTO<AdminWalletTransactionDTO>>
    >(ADMIN_WALLET_TRANSACTION_ROUTES.LIST, {
      params: {
        ...filters,
        walletId,
      },
    });

    return response.data;
  },
};
