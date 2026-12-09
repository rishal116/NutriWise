
"use client";

import { useState } from "react";
import { AlertTriangle, Loader2, X } from "lucide-react";

interface CancelProgramConfirmDialogProps {
  loading: boolean;
  onCancel: () => void;
  onConfirm: (cancellationReason: string) => void;
}

export default function CancelProgramConfirmDialog({
  loading,
  onCancel,
  onConfirm,
}: CancelProgramConfirmDialogProps) {
  const [cancellationReason, setCancellationReason] = useState("");

  const handleConfirm = () => {
    const reason = cancellationReason.trim();

    if (!reason || loading) return;

    onConfirm(reason);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-program-dialog-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-5 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <AlertTriangle size={22} />
          </div>

          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X size={18} />
          </button>
        </div>

        <h2
          id="cancel-program-dialog-title"
          className="text-lg font-bold text-slate-900"
        >
          Cancel this program?
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-500">
          Are you sure you want to cancel this program? This action cannot be
          undone. Please provide a reason for cancellation.
        </p>

        <div className="mt-5">
          <label
            htmlFor="cancellation-reason"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Cancellation reason
          </label>

          <textarea
            id="cancellation-reason"
            value={cancellationReason}
            onChange={(event) => setCancellationReason(event.target.value)}
            placeholder="Enter your reason for cancelling..."
            rows={4}
            disabled={loading}
            maxLength={500}
            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-red-400 focus:ring-2 focus:ring-red-100 disabled:cursor-not-allowed disabled:bg-slate-50"
          />
        </div>

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Keep Program
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading || !cancellationReason.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Cancelling...
              </>
            ) : (
              <>
                <AlertTriangle size={16} />
                Yes, Cancel Program
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
