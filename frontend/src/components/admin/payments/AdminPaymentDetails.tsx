import { X } from "lucide-react";

import type { AdminPaymentDTO } from "@/dtos/admin/payment/admin-payment.dto";

import AdminFinancialStatusBadge from "./AdminFinancialStatusBadge";
import {
  formatCurrency,
  formatDate,
  formatLabel,
} from "./financial-formatters";

interface AdminPaymentDetailsProps {
  payment: AdminPaymentDTO;
  onClose: () => void;
}

export default function AdminPaymentDetails({
  payment,
  onClose,
}: AdminPaymentDetailsProps) {
  const details = [
    ["Item", payment.itemSnapshot.title],
    ["Item type", formatLabel(payment.itemType)],
    ["Item ID", payment.itemId],
    ["Provider", payment.provider.toUpperCase()],
    [
      "Payment method",
      payment.paymentMethod ? formatLabel(payment.paymentMethod) : "—",
    ],
    ["Buyer ID", payment.buyerId],
    ["Seller ID", payment.sellerId ?? "—"],
    [
      "Refunded amount",
      formatCurrency(payment.refundedAmount, payment.currency),
    ],
    ["Currency", payment.currency.toUpperCase()],
    ["Created", formatDate(payment.createdAt)],
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-detail-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-start justify-between border-b border-gray-200 p-5">
          <div>
            <h2
              id="payment-detail-title"
              className="text-lg font-semibold text-gray-900"
            >
              Payment details
            </h2>
            <p className="mt-1 break-all text-sm text-gray-500">
              #{payment._id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close payment details"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-5 p-5">
          <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
            <div>
              <p className="text-sm text-gray-500">Payment amount</p>
              <p className="mt-1 text-2xl font-semibold text-gray-900">
                {formatCurrency(payment.amount, payment.currency)}
              </p>
            </div>

            <AdminFinancialStatusBadge status={payment.status} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <p className="text-xs font-medium text-gray-500">{label}</p>
                <p className="mt-1 break-words text-sm text-gray-900">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-gray-200 p-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
