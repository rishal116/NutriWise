"use client";

import { useMutation } from "@tanstack/react-query";
import { AlertCircle, Loader2, RefreshCw } from "lucide-react";
import { toast } from "sonner";

import { programRecoveryService } from "@/services/user/program-recovery.service";

interface RecoveryCheckoutPanelProps {
  programId: string;
  missedDay: number | null;
}

export function RecoveryCheckoutPanel({
  programId,
  missedDay,
}: RecoveryCheckoutPanelProps) {
  const checkoutMutation = useMutation({
    mutationFn: () => programRecoveryService.createRecoveryCheckout(programId),

    onSuccess: (response) => {
      if (!response.success || !response.data?.checkoutUrl) {
        toast.error(response.message || "Unable to start recovery checkout");
        return;
      }

      window.location.assign(response.data.checkoutUrl);
    },

    onError: (error: Error) => {
      toast.error(error.message || "Failed to create recovery checkout");
    },
  });

  return (
    <div className="mt-4 rounded-xl border border-rose-200 bg-white p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
          <AlertCircle className="h-5 w-5" aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-bold text-slate-900">
            Program recovery required
          </h3>

          <p className="mt-1 text-xs leading-5 text-slate-600">
            {missedDay !== null
              ? `You missed Day ${missedDay}. Complete the recovery payment to unlock your program and continue your progress.`
              : "A missed program day requires recovery before you can continue."}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => checkoutMutation.mutate()}
        disabled={checkoutMutation.isPending}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {checkoutMutation.isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Preparing checkout...
          </>
        ) : (
          <>
            <RefreshCw className="h-4 w-4" />
            Recover Program
          </>
        )}
      </button>

      <p className="mt-2 text-center text-[11px] text-slate-500">
        Your recovery fee will be shown securely at checkout.
      </p>
    </div>
  );
}
