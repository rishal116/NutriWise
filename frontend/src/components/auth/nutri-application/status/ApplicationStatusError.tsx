
"use client";

import { RotateCw, XCircle } from "lucide-react";

interface ApplicationStatusErrorProps {
  onRetry: () => void;
}

export default function ApplicationStatusError({
  onRetry,
}: ApplicationStatusErrorProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <XCircle className="mx-auto h-14 w-14 text-red-500" />

        <h1 className="mt-5 text-xl font-bold text-slate-900">
          Couldn&apos;t load your application status
        </h1>

        <p className="mt-2 text-sm text-slate-600">
          Something went wrong while fetching your status. Please check
          your connection and try again.
        </p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700"
        >
          <RotateCw className="h-4 w-4" />
          Try Again
        </button>
      </section>
    </main>
  );
}
