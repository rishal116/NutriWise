import {
  Activity,
  CheckCircle2,
  Clock,
  LoaderCircle,
  Target,
} from "lucide-react";

import type { DayActivityResultResponseDTO } from "@/dtos/nutritionist/program-progress/day-activity-result-response.dto";
import type { ProgramDaySummaryResponseDTO } from "@/dtos/nutritionist/program-progress/program-day-summary-response.dto";

import {
  ACTIVITY_STATUS_STYLES,
  formatDate,
  formatStatus,
} from "./progress-formatters";

interface DayActivitiesPanelProps {
  selectedDay: ProgramDaySummaryResponseDTO | null;
  activities: DayActivityResultResponseDTO[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

function formatActivityValue(
  value: DayActivityResultResponseDTO["value"],
  unit?: string,
): string | null {
  if (value === undefined || value === null) {
    return null;
  }

  if (typeof value === "boolean") {
    return value ? "Yes" : "No";
  }

  if (Array.isArray(value)) {
    return value.join(", ") || "—";
  }

  if (typeof value === "number") {
    return `${value}${unit ? ` ${unit}` : ""}`;
  }

  return value || "—";
}

export function DayActivitiesPanel({
  selectedDay,
  activities,
  loading,
  error,
  onRetry,
}: DayActivitiesPanelProps) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h2 className="font-bold text-slate-900">
            {selectedDay
              ? `Day ${selectedDay.dayNumber} activities`
              : "Day activities"}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {selectedDay
              ? `${selectedDay.completedActivities} completed · ${selectedDay.skippedActivities} skipped`
              : "Choose a program day to view its activities."}
          </p>
        </div>

        <Activity className="h-5 w-5 text-emerald-700" />
      </div>

      {!selectedDay ? (
        <div className="p-10 text-center">
          <Target className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-3 text-sm text-slate-500">
            Select a day from the list to view activities.
          </p>
        </div>
      ) : loading ? (
        <div className="flex items-center justify-center gap-2 p-10 text-sm text-slate-500">
          <LoaderCircle className="h-5 w-5 animate-spin" />
          Loading activities...
        </div>
      ) : error ? (
        <div className="p-5">
          <p className="text-sm text-rose-600">{error}</p>

          <button
            type="button"
            onClick={onRetry}
            className="mt-3 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            Try again
          </button>
        </div>
      ) : activities.length === 0 ? (
        <div className="p-10 text-center">
          <Activity className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-3 text-sm font-medium text-slate-600">
            No activities found for this day.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {activities.map((activity) => {
            const recordedValue = formatActivityValue(
              activity.value,
              activity.unit,
            );

            return (
              <article key={activity.activityId} className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-900">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-xs capitalize text-slate-500">
                      {activity.category.replaceAll("_", " ")} ·{" "}
                      {activity.valueType.replaceAll("_", " ")}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                      ACTIVITY_STATUS_STYLES[activity.status] ??
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {formatStatus(activity.status)}
                  </span>
                </div>

                {(activity.targetValue !== undefined ||
                  recordedValue !== null) && (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {activity.targetValue !== undefined && (
                      <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs text-slate-500">Target</p>

                        <p className="mt-1 text-sm font-semibold text-slate-800">
                          {activity.targetValue}
                          {activity.targetUnit ? ` ${activity.targetUnit}` : ""}
                        </p>
                      </div>
                    )}

                    {recordedValue !== null && (
                      <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs text-slate-500">Recorded value</p>

                        <p className="mt-1 whitespace-pre-wrap text-sm font-semibold text-slate-800">
                          {recordedValue}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activity.skippedReason && (
                  <p className="mt-3 text-sm text-rose-700">
                    <span className="font-semibold">Skip reason: </span>
                    {activity.skippedReason}
                  </p>
                )}

                {activity.notes && (
                  <p className="mt-3 whitespace-pre-wrap text-sm text-slate-600">
                    <span className="font-semibold text-slate-700">
                      Client notes:{" "}
                    </span>
                    {activity.notes}
                  </p>
                )}

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                  {activity.startedAt && (
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Started {formatDate(activity.startedAt)}
                    </span>
                  )}

                  {activity.completedAt && (
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Completed {formatDate(activity.completedAt)}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
