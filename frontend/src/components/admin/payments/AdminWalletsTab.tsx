"use client";

import { useState } from "react";
import { ArrowRight, Eye, Loader2, Search } from "lucide-react";

import type { AdminWalletDTO } from "@/dtos/admin/wallet/admin-wallet.dto";
import type { WalletOwnerType } from "@/constants/common/wallet.constants";

import AdminFinancialEmptyState from "./AdminFinancialEmptyState";
import AdminFinancialStatusBadge from "./AdminFinancialStatusBadge";
import {
  formatCurrency,
  formatDate,
  formatLabel,
} from "./financial-formatters";

interface AdminWalletsTabProps {
  wallets: AdminWalletDTO[];
  loading: boolean;
  hasMore: boolean;
  search: string;
  ownerType: WalletOwnerType | "all";
  onSearchChange: (value: string) => void;
  onOwnerTypeChange: (value: WalletOwnerType | "all") => void;
  onSearch: () => void;
  onClear: () => void;
  onLoadMore: () => Promise<void>;
  onViewTransactions: (wallet: AdminWalletDTO) => void;
}

export default function AdminWalletsTab({
  wallets,
  loading,
  hasMore,
  search,
  ownerType,
  onSearchChange,
  onOwnerTypeChange,
  onSearch,
  onClear,
  onLoadMore,
  onViewTransactions,
}: AdminWalletsTabProps) {
  const [loadingMore, setLoadingMore] = useState(false);

  const handleLoadMore = async () => {
    setLoadingMore(true);

    try {
      await onLoadMore();
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Wallet management
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Review wallet balances and transaction history.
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
              placeholder="Search wallets..."
              className="h-10 w-full rounded-lg border border-gray-200 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-50 sm:w-56"
            />
          </div>

          <select
            value={ownerType}
            onChange={(event) =>
              onOwnerTypeChange(event.target.value as WalletOwnerType | "all")
            }
            className="h-10 rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none focus:border-emerald-500 sm:w-44"
          >
            <option value="all">All owners</option>
            <option value="admin">Admin</option>
            <option value="nutritionist">Nutritionist</option>
            <option value="user">User</option>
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
          <table className="w-full min-w-[760px] text-left">
            <thead className="bg-gray-50">
              <tr>
                {[
                  "Wallet",
                  "Owner type",
                  "Available balance",
                  "Escrow balance",
                  "Status",
                  "Last activity",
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
                wallets.map((wallet) => (
                  <tr key={wallet._id} className="hover:bg-gray-50/70">
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">
                        #{wallet._id.slice(-8).toUpperCase()}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Owner: {wallet.ownerId.slice(-8)}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-700">
                      {formatLabel(wallet.ownerType)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm font-medium text-gray-900">
                      {formatCurrency(wallet.availableBalance, wallet.currency)}
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-700">
                      {formatCurrency(wallet.escrowBalance, wallet.currency)}
                    </td>

                    <td className="px-4 py-4">
                      <AdminFinancialStatusBadge
                        status={wallet.isActive ? "success" : "inactive"}
                      />
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 text-sm text-gray-500">
                      {formatDate(wallet.lastTransactionAt)}
                    </td>

                    <td className="px-4 py-4">
                      <button
                        type="button"
                        onClick={() => onViewTransactions(wallet)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-100"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Transactions
                      </button>
                    </td>
                  </tr>
                ))}

              {loading && (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Loader2 className="mx-auto h-6 w-6 animate-spin text-gray-400" />
                    <p className="mt-2 text-sm text-gray-500">
                      Loading wallets...
                    </p>
                  </td>
                </tr>
              )}

              {!loading && wallets.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <AdminFinancialEmptyState
                      title="No wallets found"
                      description="Try another owner type or search term."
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
          Showing {wallets.length} wallet{wallets.length === 1 ? "" : "s"}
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
