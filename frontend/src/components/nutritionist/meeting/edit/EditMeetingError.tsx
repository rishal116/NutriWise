
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";

interface EditMeetingErrorProps {
  onRetry: () => void;
  onBack: () => void;
}

export default function EditMeetingError({
  onRetry,
  onBack,
}: EditMeetingErrorProps) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#f6f8f7] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
          <AlertCircle size={26} />
        </div>

        <h1 className="mt-5 text-lg font-bold text-slate-900">
          Couldn&apos;t load meeting
        </h1>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          We couldn&apos;t retrieve the meeting details. Please try again.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Back
          </button>

          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
