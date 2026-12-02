import {
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface UserMeetingDetailsErrorProps {
  onBack: () => void;
  onRetry: () => void;
}

export default function UserMeetingDetailsError({
  onBack,
  onRetry,
}: UserMeetingDetailsErrorProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section
        role="alert"
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertCircle size={26} aria-hidden="true" />
        </div>

        <h1 className="text-xl font-bold text-slate-900">
          Unable to load this meeting
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          The meeting may be unavailable, or there may be a connection issue.
        </p>

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onBack}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            Go back
          </button>

          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <RefreshCw size={15} aria-hidden="true" />
            Try again
          </button>
        </div>
      </section>
    </div>
  );
}