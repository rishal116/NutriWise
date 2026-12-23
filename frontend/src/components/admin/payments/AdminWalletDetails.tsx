import { X } from "lucide-react";

import type { AdminWalletDTO } from "@/dtos/admin/wallet/admin-wallet.dto";
import type { AdminWalletTransactionDTO } from "@/dtos/admin/wallet/admin-wallet-transaction.dto";

import AdminWalletTransactionList from "./AdminWalletTransactionList";
import { formatCurrency, formatLabel } from "./financial-formatters";

interface AdminWalletDetailsProps {
  wallet: AdminWalletDTO;
  transactions: AdminWalletTransactionDTO[];
  loading: boolean;
  hasMore: boolean;
  onClose: () => void;
  onLoadMore: () => Promise<void>;
}

export default function AdminWalletDetails({
  wallet,
  transactions,
  loading,
  hasMore,
  onClose,
  onLoadMore,
}: AdminWalletDetailsProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="wallet-detail-title"
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        <div className="flex items-start justify-between gap-3 border-b border-gray-200 p-5">
          <div>
            <h2
              id="wallet-detail-title"
              className="text-lg font-semibold text-gray-900"
            >
              Wallet transactions
            </h2>

            <p className="mt-1 break-all text-sm text-gray-500">
              {formatLabel(wallet.ownerType)} · #{wallet._id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close wallet details"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 border-b border-gray-200 p-5 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-500">Available balance</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {formatCurrency(wallet.availableBalance, wallet.currency)}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 p-4">
            <p className="text-sm text-gray-500">Escrow balance</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {formatCurrency(wallet.escrowBalance, wallet.currency)}
            </p>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto p-5">
          <AdminWalletTransactionList
            transactions={transactions}
            currency={wallet.currency}
            loading={loading}
            hasMore={hasMore}
            onLoadMore={onLoadMore}
          />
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
