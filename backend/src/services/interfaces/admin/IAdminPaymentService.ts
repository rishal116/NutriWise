import type { AdminPaymentQueryDTO } from "../../../dtos/admin/payment/admin-payment-query.dto";
import type { AdminPaymentResponseDTO } from "../../../dtos/admin/payment/admin-payment-response.dto";
import type { AdminPaymentStatisticsResponseDTO } from "../../../dtos/admin/payment/admin-payment-statistics-response.dto";
import type { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";

export interface IAdminPaymentService {
  getPayments(
    filters: AdminPaymentQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<AdminPaymentResponseDTO>>;

  getPaymentById(paymentId: string): Promise<AdminPaymentResponseDTO>;

  getPaymentStatistics(): Promise<AdminPaymentStatisticsResponseDTO>;
}
