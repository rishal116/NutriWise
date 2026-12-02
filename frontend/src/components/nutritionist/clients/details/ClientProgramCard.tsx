
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  PauseCircle,
  PlayCircle,
  XCircle,
} from "lucide-react";

import type {
  ClientProgramSummaryDTO,
  ProgramStatus,
} from "@/dtos/nutritionist/client/client-response.dto";

interface ClientProgramCardProps {
  clientId: string;
  program: ClientProgramSummaryDTO;
}

const PROGRAM_STYLES: Record<
  ProgramStatus,
  { badge: string; icon: typeof PlayCircle; label: string }
> = {
  upcoming: {
    badge: "border-sky-200 bg-sky-50 text-sky-700",
    icon: Clock3,
    label: "Upcoming",
  },
  active: {
    badge: "border-emerald-200 bg-emerald-50 text-emerald-700",
    icon: PlayCircle,
    label: "Active",
  },
  paused: {
    badge: "border-amber-200 bg-amber-50 text-amber-700",
    icon: PauseCircle,
    label: "Paused",
  },
  completed: {
    badge: "border-slate-200 bg-slate-100 text-slate-600",
    icon: CheckCircle2,
    label: "Completed",
  },
  cancelled: {
    badge: "border-rose-200 bg-rose-50 text-rose-700",
    icon: XCircle,
    label: "Cancelled",
  },
};

const DEFAULT_STATUS_STYLE = {
  badge: "border-slate-200 bg-slate-100 text-slate-600",
  icon: Clock3,
  label: "Unknown",
};

function formatDate(value?: string | null): string {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface DateItemProps {
  label: string;
  value: string;
}

function DateItem({ label, value }: DateItemProps) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-100 bg-slate-50 p-3">
      <div className="mb-2 flex items-center gap-1.5 text-slate-400">
        <CalendarDays size={13} aria-hidden="true" />
        <span className="text-[10px] font-bold uppercase tracking-wider">
          {label}
        </span>
      </div>

      <p className="truncate text-xs font-semibold text-slate-700">
        {value}
      </p>
    </div>
  );
}

export default function ClientProgramCard({
  clientId,
  program,
}: ClientProgramCardProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const percentage = Number.isFinite(program.completionPercentage)
    ? Math.min(100, Math.max(0, program.completionPercentage))
    : 0;

  const duration = Number.isFinite(program.durationDays)
    ? Math.max(0, program.durationDays)
    : 0;

  const currentDay = Number.isFinite(program.currentDay)
    ? Math.min(duration, Math.max(0, program.currentDay))
    : 0;

  const status = PROGRAM_STYLES[program.programStatus] ?? DEFAULT_STATUS_STYLE;
  const StatusIcon = status.icon;

  const progressUrl =
    `/nutritionist/clients/${encodeURIComponent(clientId)}` +
    `/programs/${encodeURIComponent(program.userProgramId)}/progress`;

  const handleViewProgress = () => {
    if (isLoading) return;

    setIsLoading(true);
    router.push(progressUrl);
  };

  const roundedPercentage = Math.round(percentage);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
      {/* Top accent */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500" />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Program heading */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
              Nutrition program
            </p>

            <h3 className="mt-1.5 line-clamp-2 text-base font-bold leading-6 text-slate-900 transition-colors group-hover:text-emerald-700">
              {program.planTitle || "Untitled program"}
            </h3>
          </div>

          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-bold ${status.badge}`}
          >
            <StatusIcon size={13} aria-hidden="true" />
            {status.label}
          </span>
        </div>

        {/* Progress */}
        <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold text-slate-600">
              Program progress
            </span>

            <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold tabular-nums text-emerald-700">
              {roundedPercentage}%
            </span>
          </div>

          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-label={`${program.planTitle || "Nutrition program"} completion`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={roundedPercentage}
            aria-valuetext={`${roundedPercentage}% completed`}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-[width] duration-500 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <p className="mt-2.5 text-xs font-medium text-slate-500">
            Day {currentDay} of {duration}
          </p>
        </div>

        {/* Program dates */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <DateItem
            label="Start date"
            value={formatDate(program.startDate)}
          />

          <DateItem
            label="End date"
            value={formatDate(program.endDate)}
          />
        </div>

        {/* Duration */}
        <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
          <Clock3 size={14} aria-hidden="true" />

          <span>
            Duration:{" "}
            <span className="font-semibold text-slate-700">
              {duration} {duration === 1 ? "day" : "days"}
            </span>
          </span>
        </div>

        {/* Action */}
        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={handleViewProgress}
            disabled={isLoading}
            aria-label={`View progress for ${program.planTitle || "nutrition program"}`}
            className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
          >
            {isLoading ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                Opening progress...
              </>
            ) : (
              <>
                View Progress
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
