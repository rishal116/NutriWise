import { ListChecks } from "lucide-react";

import type { NutritionistPlanDayListItemDTO } from "@/dtos/nutritionist/plan-day/nutri-plan-day-list-item.dto";

interface PlanDayCardProps {
  day: NutritionistPlanDayListItemDTO;
  onClick: (dayNumber: number) => void;
}

const STATUS_STYLES = {
  draft: "bg-slate-100 text-slate-600",
  published: "bg-emerald-100 text-emerald-700",
} as const;

export default function PlanDayCard({ day, onClick }: PlanDayCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(day.dayNumber)}
      className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-colors hover:border-emerald-200 hover:bg-emerald-50/30"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900">
            Day {day.dayNumber}
          </p>

          <p className="mt-1 truncate text-xs font-semibold text-slate-600">
            {day.title}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold capitalize ${
            STATUS_STYLES[day.status]
          }`}
        >
          {day.status}
        </span>
      </div>

      {day.objective && (
        <p className="line-clamp-2 text-xs font-medium text-slate-500">
          {day.objective}
        </p>
      )}

      <p className="line-clamp-2 text-xs text-slate-400">{day.description}</p>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-500">
        <div className="flex items-center gap-1.5">
          <ListChecks size={14} className="text-slate-400" />

          <span>
            {day.totalActivities}{" "}
            {day.totalActivities === 1 ? "activity" : "activities"}
          </span>
        </div>

        <span className="text-emerald-600">
          {day.requiredActivities} required
        </span>
      </div>
    </button>
  );
}
