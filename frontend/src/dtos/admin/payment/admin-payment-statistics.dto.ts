export interface AdminPaymentStatisticsDTO {
  totalPayments: number;
  paidPayments: number;
  pendingPayments: number;
  failedPayments: number;
  refundedPayments: number;
  grossCollectedAmount: number;
  totalRefundedAmount: number;
}
