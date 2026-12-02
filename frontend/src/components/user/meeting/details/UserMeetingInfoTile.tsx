import type { ReactNode } from "react";

interface UserMeetingInfoTileProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export default function UserMeetingInfoTile({
  icon,
  label,
  value,
}: UserMeetingInfoTileProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-slate-200/80 bg-slate-50 px-3 py-4 text-center">
      <span className="mb-1.5 text-emerald-600">{icon}</span>

      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="mt-0.5 break-words text-xs font-bold text-slate-700">
        {value}
      </p>
    </div>
  );
}
