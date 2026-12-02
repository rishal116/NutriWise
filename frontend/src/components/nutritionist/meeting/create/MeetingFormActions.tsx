interface MeetingFormActionsProps {
  isSubmitting: boolean;
  isDisabled: boolean;
  onCancel: () => void;
}

export default function MeetingFormActions({
  isSubmitting,
  isDisabled,
  onCancel,
}: MeetingFormActionsProps) {
  return (
    <div className="flex gap-3 pt-4">
      <button
        type="button"
        onClick={onCancel}
        disabled={isSubmitting}
        className="flex-1 py-3.5 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={isDisabled}
        className="flex-1 rounded-xl bg-emerald-700 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? "Scheduling..." : "Create Session"}
      </button>
    </div>
  );
}
