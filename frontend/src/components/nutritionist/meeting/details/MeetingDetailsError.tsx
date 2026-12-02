
"use client";

import { AlertCircle, RefreshCw } from "lucide-react";

interface MeetingDetailsErrorProps {
  onRetry: () => void;
  onBack: () => void;
}

export default function MeetingDetailsError({
  onRetry,
  onBack,
}: MeetingDetailsErrorProps) {
  return (
    <div className="flex min-w-0 items-center justify-center bg-slate-50 px-4 py-10">
      <section
        role="alert"
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertCircle size={26} />
        </div>

        <h1 className="text-xl font-bold text-slate-900">
          Unable to load meeting
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          We could not retrieve this consultation. Check your connection and
          try again.
        </p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <RefreshCw size={16} />
          Try again
        </button>

        <button
          type="button"
          onClick={onBack}
          className="mt-2 w-full rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Back to meetings
        </button>
      </section>
    </div>
  );
}
