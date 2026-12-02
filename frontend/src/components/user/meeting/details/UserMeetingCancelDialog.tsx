"use client";

import { useEffect, useRef, useState } from "react";
import {
  Ban,
  RefreshCw,
  X,
} from "lucide-react";

import { MAX_REASON_LENGTH } from "./user-meeting-details.utils";

interface UserMeetingCancelDialogProps {
  nutritionistName: string;
  cancelling: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
}

export default function UserMeetingCancelDialog({
  nutritionistName,
  cancelling,
  onClose,
  onConfirm,
}: UserMeetingCancelDialogProps) {
  const [reason, setReason] = useState("");
  const keepButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    keepButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !cancelling) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [cancelling, onClose]);

  const length = reason.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !cancelling) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-meeting-title"
        aria-describedby="cancel-meeting-description"
        className="max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-lg sm:rounded-3xl"
      >
        <div className="flex items-start gap-4 border-b border-slate-100 px-5 pb-4 pt-5 sm:px-7 sm:pt-6">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-4 ring-rose-50/60">
            <Ban size={21} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <h2
              id="cancel-meeting-title"
              className="text-lg font-bold text-slate-900 sm:text-xl"
            >
              Cancel meeting?
            </h2>

            <p
              id="cancel-meeting-description"
              className="mt-1 text-sm leading-6 text-slate-600"
            >
              This will cancel your scheduled meeting with{" "}
              <span className="font-semibold text-slate-800">
                {nutritionistName}
              </span>
              .
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={cancelling}
            aria-label="Close cancellation dialog"
            className="-mr-1 -mt-1 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-600 disabled:opacity-50"
          >
            <X size={18} aria-hidden="true" />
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
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            maxLength={MAX_REASON_LENGTH}
            rows={4}
            required
            disabled={cancelling}
            placeholder="e.g. I have a schedule conflict and cannot attend..."
            aria-describedby="cancellationReason-help"
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-600 focus:bg-white focus:ring-4 focus:ring-emerald-600/10 disabled:cursor-not-allowed disabled:opacity-60"
          />

          <div
            id="cancellationReason-help"
            className="mt-2 flex items-center justify-between gap-3 text-xs"
          >
            <span className="text-slate-500">
              Your nutritionist will see this reason.
            </span>

            <span
              className={`shrink-0 font-semibold tabular-nums ${
                length >= MAX_REASON_LENGTH
                  ? "text-rose-600"
                  : length >= 450
                    ? "text-amber-600"
                    : "text-slate-400"
              }`}
            >
              {length}/{MAX_REASON_LENGTH}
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
            onClick={() => void onConfirm(reason)}
            disabled={cancelling || !reason.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-3 text-sm font-semibold text-rose-600 transition hover:border-rose-600 hover:bg-rose-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-rose-200 disabled:hover:bg-white disabled:hover:text-rose-600"
          >
            {cancelling ? (
              <RefreshCw size={16} className="animate-spin" />
            ) : (
              <Ban size={16} />
            )}

            {cancelling ? "Cancelling..." : "Confirm cancellation"}
          </button>
        </div>
      </div>
    </div>
  );
}