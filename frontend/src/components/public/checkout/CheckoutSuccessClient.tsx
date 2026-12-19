"use client";

import { useSearchParams, useRouter } from "next/navigation";
import {
  CheckCircle,
  Loader2,
  Clock,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { useEffect, useState, useCallback, useRef } from "react";

import { checkoutService } from "@/services/user/checkout.service";
import type { CheckoutStatusData } from "@/types/checkout.types";
import { getErrorMessage } from "@/utils/getErrorMessage";

type VerificationState =
  "verifying" | "completed" | "pending_timeout" | "failed";

const MAX_POLL_ATTEMPTS = 10;
const POLL_INTERVAL_MS = 2000;

export default function CheckoutSuccessClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const sessionId = searchParams.get("session_id");

  const [state, setState] = useState<VerificationState>("verifying");
  const [statusData, setStatusData] = useState<CheckoutStatusData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [pollCount, setPollCount] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const pollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (pollTimerRef.current) {
      clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  }, []);

  const checkStatus = useCallback(
    async (currentPollCount: number) => {
      if (!sessionId) return;

      try {
        const response = await checkoutService.getStatus(sessionId);
        const data = response.data;

        setStatusData(data);
        setErrorMessage("");

        if (data.status === "completed") {
          clearTimer();
          setState("completed");
          return;
        }

        if (data.status === "failed") {
          clearTimer();
          setErrorMessage(data.message || "Payment verification failed.");
          setState("failed");
          return;
        }

        // Payment is still pending.
        if (currentPollCount < MAX_POLL_ATTEMPTS) {
          const nextPollCount = currentPollCount + 1;

          setPollCount(nextPollCount);

          pollTimerRef.current = setTimeout(() => {
            void checkStatus(nextPollCount);
          }, POLL_INTERVAL_MS);
        } else {
          clearTimer();
          setState("pending_timeout");
        }
      } catch (error: unknown) {
        const message = getErrorMessage(error);

        console.error("Payment status verification failed:", message);

        if (currentPollCount < MAX_POLL_ATTEMPTS) {
          const nextPollCount = currentPollCount + 1;

          setPollCount(nextPollCount);

          pollTimerRef.current = setTimeout(() => {
            void checkStatus(nextPollCount);
          }, POLL_INTERVAL_MS);
        } else {
          clearTimer();
          setErrorMessage(message);
          setState("pending_timeout");
        }
      }
    },
    [sessionId, clearTimer],
  );

  useEffect(() => {
    if (!sessionId) {
      router.replace("/");
      return;
    }

    setState("verifying");
    setPollCount(0);

    void checkStatus(0);

    return () => {
      clearTimer();
    };
  }, [sessionId, router, checkStatus, clearTimer]);

  const handleManualRefresh = async () => {
    clearTimer();

    setIsRefreshing(true);
    setState("verifying");
    setPollCount(0);
    setErrorMessage("");

    try {
      await checkStatus(0);
    } finally {
      setIsRefreshing(false);
    }
  };

  if (!sessionId) {
    return null;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-8 sm:px-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 text-center shadow-xs sm:p-8">
        {/* Verifying */}
        {state === "verifying" && (
          <div className="py-4">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 sm:h-16 sm:w-16">
              <Loader2 className="animate-spin text-emerald-600" size={32} />
            </div>

            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Verifying Payment
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              We are verifying your Stripe transaction and confirming your
              purchase...
            </p>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
              <span>
                Attempt {Math.min(pollCount + 1, MAX_POLL_ATTEMPTS)} of{" "}
                {MAX_POLL_ATTEMPTS}
              </span>
            </div>
          </div>
        )}

        {/* Completed */}
        {state === "completed" && (
          <div>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 sm:h-16 sm:w-16">
              <CheckCircle className="text-emerald-600" size={36} />
            </div>

            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Payment Successful!
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Your nutrition coaching plan has been purchased and activated
              successfully.
            </p>

            {statusData?.itemTitle && (
              <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3 text-left text-xs font-medium text-slate-700 sm:text-sm">
                <div className="text-xs text-slate-400">Plan</div>

                <div className="font-semibold text-slate-900">
                  {statusData.itemTitle}
                </div>

                {statusData.amount != null && statusData.currency && (
                  <div className="mt-1 font-bold uppercase text-emerald-700">
                    {statusData.currency} {statusData.amount.toFixed(2)}
                  </div>
                )}
              </div>
            )}

            <p className="mt-4 truncate text-xs font-medium text-slate-400">
              Ref: {sessionId}
            </p>

            <button
              type="button"
              onClick={() => router.push("/user/programs")}
              className="mt-6 w-full rounded-xl bg-emerald-700 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lg sm:text-base"
            >
              Go to Dashboard
            </button>
          </div>
        )}

        {/* Pending */}
        {state === "pending_timeout" && (
          <div>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 sm:h-16 sm:w-16">
              <Clock className="text-amber-600" size={36} />
            </div>

            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Payment Confirmation Pending
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Your payment confirmation is taking longer than expected. Your
              purchase activation may still be processing.
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Please check again after a few moments or contact support if the
              issue continues.
            </p>

            <p className="mt-4 truncate text-xs font-medium text-slate-400">
              Ref: {sessionId}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleManualRefresh}
                disabled={isRefreshing}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RefreshCw
                  size={16}
                  className={isRefreshing ? "animate-spin" : ""}
                />
                Check Status Again
              </button>

              <button
                type="button"
                onClick={() => router.push("/user/programs")}
                className="w-full rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition-all duration-300 hover:bg-slate-50"
              >
                Go to Dashboard
              </button>
            </div>
          </div>
        )}

        {/* Failed */}
        {state === "failed" && (
          <div>
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 sm:h-16 sm:w-16">
              <AlertTriangle className="text-red-600" size={36} />
            </div>

            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Payment Verification Failed
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {errorMessage ||
                "We could not verify your Stripe payment completion."}
            </p>

            <p className="mt-4 truncate text-xs font-medium text-slate-400">
              Ref: {sessionId}
            </p>

            <button
              type="button"
              onClick={() => router.push("/")}
              className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:bg-slate-800"
            >
              Return to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
