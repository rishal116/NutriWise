import { clientApi } from "@/lib/axios/clientApi";
import { ADMIN_PAYMENT_ROUTES } from "@/routes/admin";

import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";
import type { InfiniteScrollResponseDTO } from "@/dtos/common/infinite-scroll-response.dto";

import type { AdminPaymentDTO } from "@/dtos/admin/payment/admin-payment.dto";

import type { AdminPaymentStatisticsDTO } from "@/dtos/admin/payment/admin-payment-statistics.dto";
import { AdminPaymentQueryDTO } from "@/dtos/admin/payment/admin-payment-query.dto";

export const adminPaymentService = {
  async getPayments(
    filters: AdminPaymentQueryDTO = {},
  ): Promise<ApiResponseDTO<InfiniteScrollResponseDTO<AdminPaymentDTO>>> {
    const response = await clientApi.get<
      ApiResponseDTO<InfiniteScrollResponseDTO<AdminPaymentDTO>>
    >(ADMIN_PAYMENT_ROUTES.LIST, { params: filters });

    return response.data;
  },

  async getPaymentById(
    paymentId: string,
  ): Promise<ApiResponseDTO<AdminPaymentDTO>> {
    const response = await clientApi.get<ApiResponseDTO<AdminPaymentDTO>>(
      ADMIN_PAYMENT_ROUTES.DETAILS(paymentId),
    );

    return response.data;
  },

  async getPaymentStatistics(): Promise<
    ApiResponseDTO<AdminPaymentStatisticsDTO>
  > {
    const response = await clientApi.get<
      ApiResponseDTO<AdminPaymentStatisticsDTO>
    >(ADMIN_PAYMENT_ROUTES.STATISTICS);

    return response.data;
  },
};
