
"use client";

import { useEffect, useRef } from "react";
import { AlertCircle, RefreshCw, X, XCircle } from "lucide-react";

interface MeetingCancelDialogProps {
  title: string;
  reason: string;
  cancelling: boolean;
  onReasonChange: (value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
}

export default function MeetingCancelDialog({
  title,
  reason,
  cancelling,
  onReasonChange,
  onClose,
  onConfirm,
}: MeetingCancelDialogProps) {
  const keepButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    keepButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !cancelling) onClose();
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [cancelling, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={() => {
        if (!cancelling) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-meeting-title"
        aria-describedby="cancel-meeting-description"
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-4 border-b border-slate-100 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-4 ring-rose-50/60">
            <AlertCircle size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <h2
              id="cancel-meeting-title"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Cancel this meeting?
            </h2>

            <p
              id="cancel-meeting-description"
              className="mt-1 text-sm leading-6 text-slate-600"
            >
              <span className="font-semibold text-slate-800">{title}</span> will
              no longer be available to join. Make sure your client is informed.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={cancelling}
            aria-label="Close cancellation dialog"
            className="-mr-1 -mt-1 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-600 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-5 sm:px-7">
          <label
            htmlFor="cancellationReason"
            className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-800"
          >
            <span>
              Reason for cancellation
              <span className="ml-1 text-rose-600" aria-hidden="true">
                *
              </span>
            </span>

            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
              Required
            </span>
          </label>

          <textarea
            id="cancellationReason"
            name="cancellationReason"
            value={reason}
            onChange={(event) => onReasonChange(event.target.value)}
            placeholder="e.g. I have an unexpected emergency and need to reschedule..."
            rows={4}
            maxLength={500}
            required
            disabled={cancelling}
            aria-describedby="cancellationReason-help"
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div
            id="cancellationReason-help"
            className="mt-2 flex items-center justify-between gap-3 text-xs"
          >
            <span className="text-slate-500">
              This reason will be shared with your client.
            </span>

            <span
              className={`shrink-0 font-semibold tabular-nums ${
                reason.length >= 500
                  ? "text-rose-600"
                  : reason.length >= 450
                    ? "text-amber-600"
                    : "text-slate-400"
              }`}
            >
              {reason.length}/500
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button
            ref={keepButtonRef}
            type="button"
            onClick={onClose}
            disabled={cancelling}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Keep meeting
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={cancelling}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-3 text-sm font-semibold text-rose-600 transition hover:border-rose-600 hover:bg-rose-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {cancelling ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <XCircle size={16} />
            )}
            {cancelling ? "Cancelling..." : "Confirm cancellation"}
          </button>
        </div>
      </section>
    </div>
  );
}
