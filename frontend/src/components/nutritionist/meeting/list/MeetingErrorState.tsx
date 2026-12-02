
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
    <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center">
      <AlertCircle size={30} className="text-red-500" />

      <h3 className="mt-3 font-semibold text-gray-900">
        Unable to load meetings
      </h3>

      <p className="mt-2 text-sm text-gray-600">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
}
