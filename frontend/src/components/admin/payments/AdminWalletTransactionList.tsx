import { ArrowDownLeft, ArrowUpRight, Loader2 } from "lucide-react";

import type { AdminWalletTransactionDTO } from "@/dtos/admin/wallet/admin-wallet-transaction.dto";

import AdminFinancialEmptyState from "./AdminFinancialEmptyState";
import AdminFinancialStatusBadge from "./AdminFinancialStatusBadge";
import {
  formatCurrency,
  formatDate,
  formatLabel,
} from "./financial-formatters";

interface AdminWalletTransactionListProps {
  transactions: AdminWalletTransactionDTO[];
  currency: string;
  loading: boolean;
  hasMore: boolean;
  onLoadMore: () => Promise<void>;
}

export default function AdminWalletTransactionList({
  transactions,
  currency,
  loading,
  hasMore,
  onLoadMore,
}: AdminWalletTransactionListProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-900">
        Transaction history
      </h3>

      {loading && transactions.length === 0 ? (
        <div className="py-12 text-center">
          <Loader2 className="mx-auto h-6 w-6 animate-spin text-gray-400" />
          <p className="mt-2 text-sm text-gray-500">Loading transactions...</p>
        </div>
      ) : transactions.length === 0 ? (
        <AdminFinancialEmptyState
          title="No transactions found"
          description="This wallet does not have any transactions to display."
        />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "Transaction",
                  "Reason",
                  "Amount",
                  "Balance after",
                  "Status",
                  "Date",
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

            <tbody className="divide-y divide-gray-100">
              {transactions.map((transaction) => (
                <tr key={transaction.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full p-1.5 ${
                          transaction.type === "credit"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {transaction.type === "credit" ? (
                          <ArrowDownLeft className="h-4 w-4" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" />
                        )}
                      </span>

                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {formatLabel(transaction.type)}
                        </p>
                        <p className="text-xs text-gray-500">
                          Ref: {transaction.referenceId}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3 text-sm text-gray-700">
                    {formatLabel(transaction.reason)}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900">
                    {transaction.type === "credit" ? "+" : "−"}
                    {formatCurrency(transaction.amount, currency)}
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-700">
                    {formatCurrency(transaction.balanceAfter, currency)}
                  </td>

                  <td className="px-4 py-3">
                    <AdminFinancialStatusBadge status={transaction.status} />
                  </td>

                  <td className="whitespace-nowrap px-4 py-3 text-sm text-gray-500">
                    {formatDate(transaction.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {hasMore && (
        <div className="flex justify-center">
          <button
            type="button"
            disabled={loading}
            onClick={() => void onLoadMore()}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Load more transactions
          </button>
        </div>
      )}
    </div>
  );
}
