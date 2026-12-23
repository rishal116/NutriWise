"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, RefreshCw } from "lucide-react";

import { adminPaymentService } from "@/services/admin/admin-payment.service";
import { adminWalletService } from "@/services/admin/admin-wallet.service";
import { adminWalletTransactionService } from "@/services/admin/admin-wallet-transaction.service";

import type { AdminPaymentDTO } from "@/dtos/admin/payment/admin-payment.dto";
import type { AdminPaymentStatisticsDTO } from "@/dtos/admin/payment/admin-payment-statistics.dto";
import type { AdminWalletDTO } from "@/dtos/admin/wallet/admin-wallet.dto";
import type { AdminWalletTransactionDTO } from "@/dtos/admin/wallet/admin-wallet-transaction.dto";
import type { PaymentStatus } from "@/constants/common/payment.constants";
import type { WalletOwnerType } from "@/constants/common/wallet.constants";

import AdminPaymentStatistics from "./AdminPaymentStatistics";
import AdminPaymentTabs from "./AdminPaymentTabs";
import type { AdminFinancialTab } from "./AdminPaymentTabs";
import AdminPaymentsTab from "./AdminPaymentsTab";
import AdminWalletsTab from "./AdminWalletsTab";
import AdminPaymentDetails from "./AdminPaymentDetails";
import AdminWalletDetails from "./AdminWalletDetails";

const PAGE_SIZE = 10;

type PaymentStatusFilter = PaymentStatus | "all";
type WalletOwnerFilter = WalletOwnerType | "all";

export default function AdminPayments() {
  const [activeTab, setActiveTab] = useState<AdminFinancialTab>("payments");

  const [statistics, setStatistics] =
    useState<AdminPaymentStatisticsDTO | null>(null);

  const [payments, setPayments] = useState<AdminPaymentDTO[]>([]);
  const [wallets, setWallets] = useState<AdminWalletDTO[]>([]);
  const [transactions, setTransactions] = useState<AdminWalletTransactionDTO[]>(
    [],
  );

  const [selectedPayment, setSelectedPayment] =
    useState<AdminPaymentDTO | null>(null);

  const [selectedWallet, setSelectedWallet] = useState<AdminWalletDTO | null>(
    null,
  );

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatusFilter>("all");

  const [ownerType, setOwnerType] = useState<WalletOwnerFilter>("all");

  const [paymentSearch, setPaymentSearch] = useState("");
  const [walletSearch, setWalletSearch] = useState("");

  const [paymentCursor, setPaymentCursor] = useState<string | undefined>();

  const [walletCursor, setWalletCursor] = useState<string | undefined>();

  const [transactionCursor, setTransactionCursor] = useState<
    string | undefined
  >();

  const [paymentHasMore, setPaymentHasMore] = useState(false);
  const [walletHasMore, setWalletHasMore] = useState(false);
  const [transactionHasMore, setTransactionHasMore] = useState(false);

  const [loading, setLoading] = useState(false);
  const [statisticsLoading, setStatisticsLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [transactionsLoading, setTransactionsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStatistics = useCallback(async () => {
    setStatisticsLoading(true);

    try {
      const response = await adminPaymentService.getPaymentStatistics();

      if (!response.success || !response.data) {
        throw new Error("Unable to load payment statistics.");
      }

      setStatistics(response.data);
    } finally {
      setStatisticsLoading(false);
    }
  }, []);

  const loadPayments = useCallback(
    async (cursor?: string, append = false) => {
      const response = await adminPaymentService.getPayments({
        limit: PAGE_SIZE,
        cursor,
        search: paymentSearch.trim() || undefined,
        status: paymentStatus === "all" ? undefined : paymentStatus,
      });

      if (!response.success || !response.data) {
        throw new Error("Unable to load payments.");
      }

      const result = response.data;

      setPayments((previous) =>
        append ? [...previous, ...result.items] : result.items,
      );

      setPaymentCursor(result.nextCursor ?? undefined);
      setPaymentHasMore(result.hasMore);
    },
    [paymentSearch, paymentStatus],
  );

  const loadWallets = useCallback(
    async (cursor?: string, append = false) => {
      const response = await adminWalletService.getWallets({
        limit: PAGE_SIZE,
        cursor,
        search: walletSearch.trim() || undefined,
        ownerType: ownerType === "all" ? undefined : ownerType,
      });

      if (!response.success || !response.data) {
        throw new Error("Unable to load wallets.");
      }

      const result = response.data;

      setWallets((previous) =>
        append ? [...previous, ...result.items] : result.items,
      );

      setWalletCursor(result.nextCursor ?? undefined);
      setWalletHasMore(result.hasMore);
    },
    [ownerType, walletSearch],
  );

  const loadTransactions = useCallback(
    async (walletId: string, cursor?: string, append = false) => {
      setTransactionsLoading(true);
      setError(null);

      try {
        const response =
          await adminWalletTransactionService.getWalletTransactions(walletId, {
            limit: PAGE_SIZE,
            cursor,
          });

        if (!response.success || !response.data) {
          throw new Error("Unable to load wallet transactions.");
        }

        const result = response.data;

        setTransactions((previous) =>
          append ? [...previous, ...result.items] : result.items,
        );

        setTransactionCursor(result.nextCursor ?? undefined);
        setTransactionHasMore(result.hasMore);
      } finally {
        setTransactionsLoading(false);
      }
    },
    [],
  );

  const refreshData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      if (activeTab === "payments") {
        await Promise.all([loadStatistics(), loadPayments()]);
      } else {
        await loadWallets();
      }
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to refresh financial data.",
      );
    } finally {
      setLoading(false);
    }
  }, [activeTab, loadPayments, loadStatistics, loadWallets]);

  useEffect(() => {
    let cancelled = false;

    const loadInitialData = async () => {
      setLoading(true);
      setError(null);

      try {
        if (activeTab === "payments") {
          await Promise.all([loadStatistics(), loadPayments()]);
        } else {
          await loadWallets();
        }
      } catch {
        if (!cancelled) {
          setError("Unable to load financial data. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadInitialData();

    return () => {
      cancelled = true;
    };
  }, [activeTab, loadPayments, loadStatistics, loadWallets]);

  const openPayment = async (paymentId: string) => {
    setSelectedPayment(null);
    setDetailLoading(true);
    setError(null);

    try {
      const response = await adminPaymentService.getPaymentById(paymentId);

      if (!response.success || !response.data) {
        throw new Error("Unable to load payment details.");
      }

      setSelectedPayment(response.data);
    } catch {
      setError("Unable to load payment details.");
    } finally {
      setDetailLoading(false);
    }
  };

  const openWallet = async (wallet: AdminWalletDTO) => {
    setSelectedWallet(wallet);
    setTransactions([]);
    setTransactionCursor(undefined);
    setTransactionHasMore(false);

    try {
      await loadTransactions(wallet._id);
    } catch {
      setError("Unable to load wallet transactions.");
    }
  };

  const closeWallet = () => {
    setSelectedWallet(null);
    setTransactions([]);
    setTransactionCursor(undefined);
    setTransactionHasMore(false);
  };

  const changeTab = (tab: AdminFinancialTab) => {
    setActiveTab(tab);
    setError(null);
  };

  const loadMorePayments = async () => {
    if (!paymentCursor) return;

    setLoading(true);

    try {
      await loadPayments(paymentCursor, true);
    } catch {
      setError("Unable to load more payments.");
    } finally {
      setLoading(false);
    }
  };

  const loadMoreWallets = async () => {
    if (!walletCursor) return;

    setLoading(true);

    try {
      await loadWallets(walletCursor, true);
    } catch {
      setError("Unable to load more wallets.");
    } finally {
      setLoading(false);
    }
  };

  const loadMoreTransactions = async () => {
    if (!selectedWallet || !transactionCursor) return;

    await loadTransactions(selectedWallet._id, transactionCursor, true);
  };

  return (
    <div className="space-y-6">
      {error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => void refreshData()}
            className="font-medium underline underline-offset-2"
          >
            Retry
          </button>
        </div>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => void refreshData()}
          disabled={loading || statisticsLoading}
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              loading || statisticsLoading ? "animate-spin" : ""
            }`}
          />
          Refresh
        </button>
      </div>

      {activeTab === "payments" && (
        <AdminPaymentStatistics statistics={statistics} />
      )}

      <AdminPaymentTabs activeTab={activeTab} onChange={changeTab} />

      {activeTab === "payments" ? (
        <AdminPaymentsTab
          payments={payments}
          loading={loading}
          hasMore={paymentHasMore}
          search={paymentSearch}
          status={paymentStatus}
          onSearchChange={setPaymentSearch}
          onStatusChange={(value) => {
            setPaymentStatus(value);
            setPaymentCursor(undefined);
          }}
          onSearch={() => {
            setPaymentCursor(undefined);
            void refreshData();
          }}
          onClear={() => {
            setPaymentSearch("");
            setPaymentStatus("all");
            setPaymentCursor(undefined);
          }}
          onLoadMore={loadMorePayments}
          onViewDetails={openPayment}
        />
      ) : (
        <AdminWalletsTab
          wallets={wallets}
          loading={loading}
          hasMore={walletHasMore}
          search={walletSearch}
          ownerType={ownerType}
          onSearchChange={setWalletSearch}
          onOwnerTypeChange={(value) => {
            setOwnerType(value);
            setWalletCursor(undefined);
          }}
          onSearch={() => {
            setWalletCursor(undefined);
            void refreshData();
          }}
          onClear={() => {
            setWalletSearch("");
            setOwnerType("all");
            setWalletCursor(undefined);
          }}
          onLoadMore={loadMoreWallets}
          onViewTransactions={openWallet}
        />
      )}

      {selectedPayment && (
        <AdminPaymentDetails
          payment={selectedPayment}
          onClose={() => setSelectedPayment(null)}
        />
      )}

      {detailLoading && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/30">
          <div className="flex items-center gap-3 rounded-xl bg-white px-5 py-4 shadow-lg">
            <Loader2 className="h-5 w-5 animate-spin text-gray-700" />
            <span className="text-sm font-medium text-gray-700">
              Loading payment details...
            </span>
          </div>
        </div>
      )}

      {selectedWallet && (
        <AdminWalletDetails
          wallet={selectedWallet}
          transactions={transactions}
          loading={transactionsLoading}
          hasMore={transactionHasMore}
          onClose={closeWallet}
          onLoadMore={loadMoreTransactions}
        />
      )}
    </div>
  );
}
