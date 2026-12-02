import { AlertCircle, RefreshCw } from "lucide-react";

interface MeetingErrorStateProps {
  message: string;
  onRetry: () => void;
}

export default function MeetingErrorState({
  message,
  onRetry,
}: MeetingErrorStateProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white py-20 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-50">
        <AlertCircle className="text-rose-600" size={24} />
      </div>

      <h2 className="text-base font-bold text-slate-600">{message}</h2>

      <button
        type="button"
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-emerald-800"
      >
        <RefreshCw size={14} aria-hidden="true" />
        Retry
      </button>
    </div>
  );
}