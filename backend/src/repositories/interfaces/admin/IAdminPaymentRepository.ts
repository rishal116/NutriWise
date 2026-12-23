import type { IBaseRepository } from "../common/IBaseRepository";
import type { IPayment } from "../../../models/payment.model";
import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import type { AdminPaymentQueryDTO } from "../../../dtos/admin/payment/admin-payment-query.dto";
import type { IAdminPaymentStatistics } from "../../../types/admin/payment/admin-payment-statistics.types";

export interface IAdminPaymentRepository extends IBaseRepository<IPayment> {
  findAllAdminPayments(
    filters: AdminPaymentQueryDTO,
  ): Promise<CursorPaginationResult<IPayment>>;

  getAdminPaymentStatistics(): Promise<IAdminPaymentStatistics>;
}
