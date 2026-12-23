import type { IPayment } from "../../../models/payment.model";

import type { AdminPaymentResponseDTO } from "../../../dtos/admin/payment/admin-payment-response.dto";
import type { AdminPaymentStatisticsResponseDTO } from "../../../dtos/admin/payment/admin-payment-statistics-response.dto";
import type { IAdminPaymentStatistics } from "../../../types/admin/payment/admin-payment-statistics.types";

export class AdminPaymentMapper {
  static toPaymentDTO(payment: IPayment): AdminPaymentResponseDTO {
    return {
      id: payment._id.toString(),
      buyerId: payment.buyerId.toString(),
      sellerId: payment.sellerId?.toString() ?? null,
      itemType: payment.itemType,
      itemId: payment.itemId.toString(),
      itemSnapshot: {
        title: payment.itemSnapshot.title,
      },
      provider: payment.provider,
      paymentMethod: payment.paymentMethod ?? null,
      status: payment.status,
      amount: payment.amount,
      refundedAmount: payment.refundedAmount,
      currency: payment.currency,
      createdAt: payment.createdAt,
    };
  }

  static toPaymentStatisticsDTO(
    statistics: IAdminPaymentStatistics,
  ): AdminPaymentStatisticsResponseDTO {
    return {
      totalPayments: statistics.totalPayments,
      paidPayments: statistics.paidPayments,
      pendingPayments: statistics.pendingPayments,
      failedPayments: statistics.failedPayments,
      refundedPayments: statistics.refundedPayments,
      grossCollectedAmount: statistics.grossCollectedAmount,
      totalRefundedAmount: statistics.totalRefundedAmount,
    };
  }
}
