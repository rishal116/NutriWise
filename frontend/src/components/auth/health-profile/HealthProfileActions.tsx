import { Loader2 } from "lucide-react";

interface HealthProfileActionsProps {
  loading: boolean;
  onSkip: () => void;
}

export default function HealthProfileActions({
  loading,
  onSkip,
}: HealthProfileActionsProps) {
  return (
    <div className="space-y-3">
      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-600/20 transition-colors hover:bg-emerald-700 active:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 sm:py-3"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Saving health profile...
          </>
        ) : (
          "Save & Continue"
        )}
      </button>

      <button
        type="button"
        onClick={onSkip}
        disabled={loading}
        className="w-full rounded-xl py-2.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Skip for now
      </button>
    </div>
  );
}
