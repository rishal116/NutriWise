
import { Check, Loader2, Play, SkipForward } from "lucide-react";

import { UserActivityTrackingStatus } from "@/types/user/program/user-program-day.types";

interface ActivityCardActionsProps {
  status: UserActivityTrackingStatus;
  isRequired: boolean;
  isPending: boolean;
  canComplete: boolean;
  onStart: () => void;
  onComplete: () => void;
  onSkip: () => void;
}

export default function ActivityCardActions({
  status,
  isRequired,
  isPending,
  canComplete,
  onStart,
  onComplete,
  onSkip,
}: ActivityCardActionsProps) {
  if (status === UserActivityTrackingStatus.NOT_STARTED) {
    return (
      <div className="flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onStart}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-100 disabled:opacity-60"
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Play className="h-3.5 w-3.5" />
          )}
          Start
        </button>
      </div>
    );
  }

  if (status !== UserActivityTrackingStatus.IN_PROGRESS) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <button
        type="button"
        onClick={onComplete}
        disabled={isPending || !canComplete}
        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
      >
        {isPending ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Check className="h-3.5 w-3.5" />
        )}
        Complete
      </button>

      {!isRequired && (
        <button
          type="button"
          onClick={onSkip}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-60"
        >
          <SkipForward className="h-3.5 w-3.5" />
          Skip
        </button>
      )}
    </div>
  );
}
