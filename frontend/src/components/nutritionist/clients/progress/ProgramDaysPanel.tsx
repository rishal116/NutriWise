
import {
  CalendarDays,
  ChevronDown,
  ChevronRight,
  LoaderCircle,
} from "lucide-react";

import type { ProgramDaySummaryResponseDTO } from "@/dtos/nutritionist/program-progress/program-day-summary-response.dto";

import { StatusBadge } from "./StatusBadge";
import { formatDate } from "./progress-formatters";

interface ProgramDaysPanelProps {
  days: ProgramDaySummaryResponseDTO[];
  selectedDay: ProgramDaySummaryResponseDTO | null;
  loading: boolean;
  loadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  onSelectDay: (day: ProgramDaySummaryResponseDTO) => void;
  onLoadMore: () => void;
  onRetry: () => void;
}

export function ProgramDaysPanel({
  days,
  selectedDay,
  loading,
  loadingMore,
  hasMore,
  error,
  onSelectDay,
  onLoadMore,
  onRetry,
}: ProgramDaysPanelProps) {
  return (
    <section className="min-w-0 rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 p-5">
        <div>
          <h2 className="font-bold text-slate-900">Program days</h2>
          <p className="mt-1 text-sm text-slate-500">
            Select a day to inspect its activities.
          </p>
        </div>

        <CalendarDays className="h-5 w-5 text-emerald-700" />
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 p-10 text-sm text-slate-500">
          <LoaderCircle className="h-5 w-5 animate-spin" />
          Loading program days...
        </div>
      ) : error && days.length === 0 ? (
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
      ) : days.length === 0 ? (
        <div className="p-10 text-center">
          <CalendarDays className="mx-auto h-8 w-8 text-slate-300" />
          <p className="mt-3 text-sm font-medium text-slate-600">
            No program days found.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {days.map((day) => {
            const isSelected =
              selectedDay?.dayNumber === day.dayNumber;

            const completion = Math.min(
              100,
              Math.max(0, day.completionPercentage),
            );

            return (
              <button
                key={day.dayNumber}
                type="button"
                onClick={() => onSelectDay(day)}
                aria-pressed={isSelected}
                className={`flex w-full items-center gap-3 p-4 text-left transition hover:bg-slate-50 ${
                  isSelected ? "bg-emerald-50/70" : "bg-white"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                    isSelected
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {day.dayNumber}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-900">
                      Day {day.dayNumber}
                    </p>

                    <StatusBadge status={day.status} />
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    {formatDate(day.date)} · {day.completedActivities}/
                    {day.totalActivities} activities
                  </p>

                  <div
                    className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label={`Day ${day.dayNumber} completion`}
                    aria-valuenow={completion}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-emerald-600"
                      style={{ width: `${completion}%` }}
                    />
                  </div>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            );
          })}
        </div>
      )}

      {error && days.length > 0 && (
        <p className="px-5 pt-3 text-sm text-rose-600">{error}</p>
      )}

      {hasMore && !loading && (
        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            disabled={loadingMore}
            onClick={onLoadMore}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loadingMore ? (
              <LoaderCircle className="h-4 w-4 animate-spin" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}

            {loadingMore ? "Loading..." : "Load more days"}
          </button>
        </div>
      )}
    </section>
  );
}
