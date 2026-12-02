
import { CalendarDays } from "lucide-react";

interface EditMeetingScheduleFieldProps {
  value: string;
  minimumDate: string;
  onChange: (value: string) => void;
}

export default function EditMeetingScheduleField({
  value,
  minimumDate,
  onChange,
}: EditMeetingScheduleFieldProps) {
  return (
    <div>
      <label
        htmlFor="scheduledAt"
        className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800"
      >
        <CalendarDays size={16} className="text-emerald-700" />
        Date and time
      </label>

      <input
        id="scheduledAt"
        name="scheduledAt"
        type="datetime-local"
        required
        min={minimumDate}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
      />

      <p className="mt-2 text-xs leading-5 text-slate-500">
        Enter the time in Indian Standard Time (IST, UTC+05:30).
        The meeting time is saved as a UTC timestamp.
      </p>
    </div>
  );
}
