import { CalendarClock, Check } from "lucide-react";

export default function MeetingSessionType() {
  return (
    <div className="space-y-1.5">
      <p className="ml-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Session Type
      </p>

      <div className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100">
          <CalendarClock size={18} className="text-emerald-700" />
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-800">
            Video Consultation
          </p>
          <p className="text-xs text-slate-500">
            Meet your client face-to-face online.
          </p>
        </div>

        <Check
          size={18}
          className="ml-auto text-emerald-700"
          strokeWidth={2.5}
        />
      </div>
    </div>
  );
}