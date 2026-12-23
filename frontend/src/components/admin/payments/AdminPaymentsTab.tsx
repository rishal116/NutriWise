"use client";

import { useState } from "react";
import { ArrowRight, Eye, Loader2, Search } from "lucide-react";

import type { AdminPaymentDTO } from "@/dtos/admin/payment/admin-payment.dto";
import type { PaymentStatus } from "@/constants/common/payment.constants";

import AdminFinancialEmptyState from "./AdminFinancialEmptyState";
import AdminFinancialStatusBadge from "./AdminFinancialStatusBadge";
import {
  formatCurrency,
  formatDate,
  formatLabel,
} from "./financial-formatters";

interface AdminPaymentsTabProps {
  payments: AdminPaymentDTO[];
  loading: boolean;
  hasMore: boolean;
  search: string;
  status: PaymentStatus | "all";
  onSearchChange: (value: string) => void;
  onStatusChange: (value: PaymentStatus | "all") => void;
  onSearch: () => void;
  onClear: () => void;
  onLoadMore: () => void;
  onViewDetails: (paymentId: string) => void;
}

const statuses: Array<PaymentStatus | "all"> = [
  "all",
  "pending",
  "paid",
  "failed",
  "partially_refunded",
  "refunded",
];

export default function AdminPaymentsTab({
  payments,
  loading,
  hasMore,
  search,
  status,
  onSearchChange,
  onStatusChange,
  onSearch,
  onClear,
  onLoadMore,
  onViewDetails,
}: AdminPaymentsTabProps) {
  const [loadingMore, setLoadingMore] = useState(false);

  const handleLoadMore = async () => {
    setLoadingMore(true);

    try {
      onLoadMore();
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Payment records
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Review payments, payment methods and refunds.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") onSearch();
              }}
              placeholder="Search payments..."
              className="h-10 w-full rounded-lg border border-gray-200 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-50 sm:w-56"
            />
          </div>

          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as PaymentStatus | "all")
            }
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500 sm:w-44"
          >
            {statuses.map((item) => (
              <option key={item} value={item}>
                {item === "all" ? "All statuses" : formatLabel(item)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onClear}
            className="h-10 rounded-lg border border-gray-200 px-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "Payment",
                  "Item",
                  "Amount",
                  "Method",
                  "Status",
                  "Date",
                  "Action",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100 bg-white">
              {!loading &&
                payments.map((payment) => (
                  <tr key={payment._id} className="hover:bg-gray-50/70">
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">
                        #{payment._id.slice(-8).toUpperCase()}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {formatLabel(payment.itemType)}
                      </p>
                    </td>

                    <td className="max-w-52 px-4 py-4">
                      <p className="truncate text-sm font-medium text-gray-800">
                        {payment.itemSnapshot.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {payment.provider.toUpperCase()}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">
                      {formatCurrency(payment.amount, payment.currency)}
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600">
                      {payment.paymentMethod
                        ? formatLabel(payment.paymentMethod)
                        : "—"}
                    </td>

                    <td className="px-4 py-4">
                      <AdminFinancialStatusBadge status={payment.status} />
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                      {formatDate(payment.createdAt)}
                    </td>

                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => onViewDetails(payment._id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Details
                      </button>
                    </td>
                  </tr>
                ))}

              {loading && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-gray-400" />
                    <p className="mt-2 text-sm text-gray-500">
                      Loading payments...
                    </p>
                  </td>
                </tr>
              )}

              {!loading && payments.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <AdminFinancialEmptyState
                      title="No payments found"
                      description="Try changing your search or status filters."
                    />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-gray-500">
          Showing {payments.length} payment{payments.length === 1 ? "" : "s"}
        </p>

        {hasMore && (
          <button
            type="button"
            disabled={loading || loadingMore}
            onClick={() => void handleLoadMore()}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            {loadingMore && <Loader2 className="h-4 w-4 animate-spin" />}
            Load more
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </section>
  );
}
