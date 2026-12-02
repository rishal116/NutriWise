import { Timer } from "lucide-react";

import {
  MAX_MEETING_DURATION,
  MIN_MEETING_DURATION,
} from "./edit-meeting.utils";

interface EditMeetingDurationFieldProps {
  value: string;
  onChange: (value: string) => void;
}

export default function EditMeetingDurationField({
  value,
  onChange,
}: EditMeetingDurationFieldProps) {
  return (
    <div>
      <label
        htmlFor="duration"
        className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800"
      >
        <Timer size={16} className="text-emerald-700" />
        Duration (minutes)
      </label>

      <input
        id="duration"
        name="durationInMinutes"
        type="number"
        required
        min={MIN_MEETING_DURATION}
        max={MAX_MEETING_DURATION}
        step={1}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Enter duration in minutes"
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"
      />

      <p className="mt-2 text-xs text-slate-500">
        Enter a duration between {MIN_MEETING_DURATION} and{" "}
        {MAX_MEETING_DURATION} minutes.
      </p>
    </div>
  );
}