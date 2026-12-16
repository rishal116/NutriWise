import { Check } from "lucide-react";

import type { UserProgramDayActivityResponseDTO } from "@/dtos/user/program-day/user-program-day-details.dto";
import { UserActivityTrackingStatus } from "@/types/user/program/user-program-day.types";

import {
  ACTIVITY_STATUS_LABELS,
  ACTIVITY_STATUS_STYLES,
  CATEGORY_ICONS,
} from "../details/program-day.types";

interface ActivityCardHeaderProps {
  activity: UserProgramDayActivityResponseDTO;
}

export default function ActivityCardHeader({
  activity,
}: ActivityCardHeaderProps) {
  const { tracking } = activity;
  const isCompleted = tracking.status === UserActivityTrackingStatus.COMPLETED;

  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
            isCompleted
              ? "bg-emerald-600 text-white"
              : "bg-emerald-100/80 text-emerald-700"
          }`}
        >
          {isCompleted ? (
            <Check className="h-4 w-4" />
          ) : (
            CATEGORY_ICONS[activity.category]
          )}
        </span>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3
              className={`text-sm font-bold tracking-tight ${
                isCompleted
                  ? "text-slate-500 line-through decoration-slate-300"
                  : "text-slate-900"
              }`}
            >
              {activity.title}
            </h3>

            {activity.isRequired && (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                Required
              </span>
            )}
          </div>

          {activity.description && (
            <p className="mt-1 text-xs font-medium text-slate-500">
              {activity.description}
            </p>
          )}
        </div>
      </div>

      <span
        className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
          ACTIVITY_STATUS_STYLES[tracking.status]
        }`}
      >
        {ACTIVITY_STATUS_LABELS[tracking.status]}
      </span>
    </div>
  );
}
