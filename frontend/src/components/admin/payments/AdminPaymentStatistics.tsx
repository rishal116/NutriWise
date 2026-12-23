import { ArrowDownLeft, CreditCard, RefreshCw, Wallet } from "lucide-react";

import type { AdminPaymentStatisticsDTO } from "@/dtos/admin/payment/admin-payment-statistics.dto";

import { formatCurrency } from "./financial-formatters";

interface AdminPaymentStatisticsProps {
  statistics: AdminPaymentStatisticsDTO | null;
}

export default function AdminPaymentStatistics({
  statistics,
}: AdminPaymentStatisticsProps) {
  const cards = [
    {
      title: "Total payments",
      value: statistics
        ? statistics.totalPayments.toLocaleString("en-IN")
        : "—",
      description: "All recorded payments",
      icon: CreditCard,
    },
    {
      title: "Gross collected",
      value: statistics ? formatCurrency(statistics.grossCollectedAmount) : "—",
      description: `${statistics?.paidPayments ?? 0} paid payments`,
      icon: ArrowDownLeft,
    },
    {
      title: "Pending payments",
      value: statistics
        ? statistics.pendingPayments.toLocaleString("en-IN")
        : "—",
      description: "Awaiting payment completion",
      icon: Wallet,
    },
    {
      title: "Total refunded",
      value: statistics ? formatCurrency(statistics.totalRefundedAmount) : "—",
      description: `${statistics?.refundedPayments ?? 0} refunded payments`,
      icon: RefreshCw,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(({ title, value, description, icon: Icon }) => (
        <div
          key={title}
          className="rounded-xl border border-gray-200 bg-white p-4 sm:p-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm text-gray-500">{title}</p>

              <p className="mt-2 break-words text-xl font-semibold text-gray-900">
                {value}
              </p>

              <p className="mt-1 text-xs text-gray-500">{description}</p>
            </div>

            <div className="rounded-lg bg-gray-100 p-2.5">
              <Icon className="h-5 w-5 text-gray-600" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
