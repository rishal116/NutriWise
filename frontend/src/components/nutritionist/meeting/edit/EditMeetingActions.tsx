
import { LoaderCircle, Save } from "lucide-react";

interface EditMeetingActionsProps {
  saving: boolean;
  disabled: boolean;
  onCancel: () => void;
}

export default function EditMeetingActions({
  saving,
  disabled,
  onCancel,
}: EditMeetingActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
      <button
        type="button"
        disabled={saving}
        onClick={onCancel}
        className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={saving || disabled}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {saving ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <Save size={17} />
        )}

        {saving ? "Saving changes..." : "Save changes"}
      </button>
    </div>
  );
}
