
import { Loader2, SkipForward, X } from "lucide-react";

interface ActivitySkipFormProps {
  reason: string;
  isPending: boolean;
  onReasonChange: (value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ActivitySkipForm({
  reason,
  isPending,
  onReasonChange,
  onConfirm,
  onCancel,
}: ActivitySkipFormProps) {
  return (
    <div className="rounded-xl bg-rose-50/60 p-3">
      <label className="text-[10px] font-semibold uppercase tracking-wider text-rose-700">
        Reason for skipping
      </label>

      <textarea
        value={reason}
        onChange={(event) => onReasonChange(event.target.value)}
        rows={2}
        className="mt-1.5 w-full rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs text-slate-700 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20"
        placeholder="e.g. Felt unwell today"
      />

      <div className="mt-2 flex gap-2">
        <button
          type="button"
          onClick={onConfirm}
          disabled={isPending || !reason.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
        >
          {isPending ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <SkipForward className="h-3.5 w-3.5" />
          )}
          Confirm skip
        </button>

        <button
          type="button"
          onClick={onCancel}
          disabled={isPending}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-[11px] font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
        >
          <X className="h-3.5 w-3.5" />
          Cancel
        </button>
      </div>
    </div>
  );
}
