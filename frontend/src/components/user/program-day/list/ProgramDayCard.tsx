import Link from "next/link";
import { CalendarCheck, ClipboardList, Dumbbell, Lock } from "lucide-react";

import type { UserProgramDayListDTO } from "@/dtos/user/program-day/user-program-day-list.dto";

import { STATUS_LABELS, STATUS_STYLES } from "./constants";

interface ProgramDayCardProps {
  programId: string;
  day: UserProgramDayListDTO;
}

export function ProgramDayCard({ programId, day }: ProgramDayCardProps) {
  const completionPercentage = Math.min(
    100,
    Math.max(0, day.completionPercentage),
  );

  const cardBody = (
    <div
      className={`group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-300 ${
        day.isLocked
          ? "cursor-not-allowed opacity-60"
          : "hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-lg"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-emerald-700">
          Day {day.dayNumber}
        </h2>

        {day.isLocked ? (
          <span
            aria-label="Locked"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500"
          >
            <Lock className="h-3.5 w-3.5" />
          </span>
        ) : (
          <span
            className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${STATUS_STYLES[day.status]}`}
          >
            {STATUS_LABELS[day.status]}
          </span>
        )}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-slate-500">Progress</span>
          <span className="font-bold text-emerald-700">
            {completionPercentage}%
          </span>
        </div>

        <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100/80 text-emerald-700">
            <Dumbbell className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Activities
            </p>
            <p className="text-sm font-bold text-slate-900">
              {day.completedActivities}/{day.totalActivities}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100/80 text-sky-700">
            <ClipboardList className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              Required
            </p>
            <p className="text-sm font-bold text-slate-900">
              {day.requiredActivities}
            </p>
          </div>
        </div>
      </div>

      {day.isLocked ? (
        <div className="mt-5 flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-center text-sm font-semibold text-slate-500">
          <Lock className="h-3.5 w-3.5" />
          Locked
        </div>
      ) : (
        <div className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-xs transition-all duration-150 group-hover:-translate-y-0.5 group-hover:bg-emerald-800 group-hover:shadow-lg">
          <CalendarCheck className="h-3.5 w-3.5" />
          View Day
        </div>
      )}
    </div>
  );

  if (day.isLocked) {
    return <div>{cardBody}</div>;
  }

  return (
    <Link
      href={`/user/programs/${programId}/days/${day.dayNumber}`}
      aria-label={`View day ${day.dayNumber}`}
    >
      {cardBody}
    </Link>
  );
}
