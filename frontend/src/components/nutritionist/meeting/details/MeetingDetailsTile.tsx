
import type { ReactNode } from "react";

interface MeetingDetailsTileProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export default function MeetingDetailsTile({
  icon,
  label,
  value,
}: MeetingDetailsTileProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
        {icon}
      </div>

      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="mt-1 wrap-break-word text-sm font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}
