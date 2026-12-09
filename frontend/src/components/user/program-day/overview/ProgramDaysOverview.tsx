"use client";

import { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  AlertCircle,
  Ban,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  Loader2,
  PauseCircle,
  RefreshCw,
  Target,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import type { ProgramDaysLifecycleStatus } from "@/dtos/user/program-day/user-program-days-overview.dto";
import { userProgramDayService } from "@/services/user/user-program-day.service";
import { RecoveryCheckoutPanel } from "./RecoveryCheckoutPanel";

type OverviewResponse = Awaited<
  ReturnType<typeof userProgramDayService.getProgramDaysOverview>
>;
type OverviewData = NonNullable<OverviewResponse["data"]>;

interface ProgramDaysOverviewProps {
  programId: string;
}

interface StatusStyle {
  label: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  bar: string;
  badge: string;
  panel: string;
}

const SKELETON_ITEMS = ["total", "completed", "current"] as const;

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

// Full class names only: Tailwind cannot detect dynamically built classes.
const STATUS_STYLES: Record<ProgramDaysLifecycleStatus, StatusStyle> = {
  not_started: {
    label: "Not started",
    description: "Your program days are not ready to begin yet.",
    icon: CalendarDays,
    accent: "from-slate-400 to-slate-500",
    bar: "from-slate-400 to-slate-500",
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
    panel: "border-slate-200 bg-slate-50 text-slate-800",
  },
  active: {
    label: "Active",
    description: "Keep going! Stay consistent with your daily activities.",
    icon: Flame,
    accent: "from-emerald-500 to-teal-500",
    bar: "from-emerald-500 to-teal-500",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    panel: "border-emerald-100 bg-emerald-50/60 text-emerald-900",
  },
  grace_period: {
    label: "Grace period",
    description:
      "You have additional time to complete your current program day.",
    icon: Clock3,
    accent: "from-amber-400 to-orange-500",
    bar: "from-amber-400 to-orange-500",
    badge: "bg-amber-50 text-amber-700 ring-amber-200",
    panel: "border-amber-100 bg-amber-50/60 text-amber-900",
  },
  paused: {
    label: "Paused",
    description: "Your program is currently paused.",
    icon: PauseCircle,
    accent: "from-sky-400 to-indigo-500",
    bar: "from-sky-400 to-indigo-500",
    badge: "bg-sky-50 text-sky-700 ring-sky-200",
    panel: "border-sky-100 bg-sky-50/60 text-sky-900",
  },
  recovery_required: {
    label: "Recovery required",
    description: "Your program needs attention before you can continue.",
    icon: AlertCircle,
    accent: "from-rose-500 to-pink-500",
    bar: "from-rose-500 to-pink-500",
    badge: "bg-rose-50 text-rose-700 ring-rose-200",
    panel: "border-rose-100 bg-rose-50/60 text-rose-900",
  },
  completed: {
    label: "Completed",
    description: "Congratulations! You have completed your program.",
    icon: Trophy,
    accent: "from-emerald-500 via-teal-500 to-sky-500",
    bar: "from-emerald-500 via-teal-500 to-sky-500",
    badge: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    panel: "border-emerald-100 bg-emerald-50/60 text-emerald-900",
  },
  cancelled: {
    label: "Cancelled",
    description: "This program has been cancelled.",
    icon: Ban,
    accent: "from-slate-400 to-slate-500",
    bar: "from-slate-400 to-slate-500",
    badge: "bg-slate-100 text-slate-700 ring-slate-200",
    panel: "border-slate-200 bg-slate-50 text-slate-800",
  },
};

const STAT_TONES = {
  sky: {
    tile: "border-sky-100 bg-sky-50/60",
    icon: "bg-sky-100 text-sky-600",
    label: "text-sky-700",
    value: "text-sky-900",
  },
  emerald: {
    tile: "border-emerald-100 bg-emerald-50/60",
    icon: "bg-emerald-100 text-emerald-600",
    label: "text-emerald-700",
    value: "text-emerald-900",
  },
  violet: {
    tile: "border-violet-100 bg-violet-50/60",
    icon: "bg-violet-100 text-violet-600",
    label: "text-violet-700",
    value: "text-violet-900",
  },
  rose: {
    tile: "border-rose-100 bg-rose-50/60",
    icon: "bg-rose-100 text-rose-600",
    label: "text-rose-700",
    value: "text-rose-900",
  },
} as const;

type StatTone = keyof typeof STAT_TONES;

interface Stat {
  label: string;
  value: string;
  icon: LucideIcon;
  tone: StatTone;
}

const DEADLINE_FORMATTER = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

function formatDeadline(deadlineMs: number): string | null {
  return Number.isNaN(deadlineMs)
    ? null
    : DEADLINE_FORMATTER.format(deadlineMs);
}

const pad = (value: number): string => String(value).padStart(2, "0");

interface GraceCountdownProps {
  deadline: string;
  gracePeriodDays: number | null | undefined;
  onExpire: () => void;
}

function GraceCountdown({
  deadline,
  gracePeriodDays,
  onExpire,
}: GraceCountdownProps) {
  const deadlineMs = new Date(deadline).getTime();
  const [now, setNow] = useState(() => Date.now());
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (Number.isNaN(deadlineMs)) return;

    const intervalId = window.setInterval(() => {
      const current = Date.now();
      setNow(current);

      if (current >= deadlineMs) {
        window.clearInterval(intervalId);
        onExpireRef.current();
      }
    }, MS_PER_SECOND);

    return () => window.clearInterval(intervalId);
  }, [deadlineMs]);

  if (Number.isNaN(deadlineMs)) return null;

  const remaining = Math.max(0, deadlineMs - now);
  const formattedDeadline = formatDeadline(deadlineMs);

  const parts = [
    ["Days", Math.floor(remaining / MS_PER_DAY)],
    ["Hours", Math.floor((remaining % MS_PER_DAY) / MS_PER_HOUR)],
    ["Minutes", Math.floor((remaining % MS_PER_HOUR) / MS_PER_MINUTE)],
    ["Seconds", Math.floor((remaining % MS_PER_MINUTE) / MS_PER_SECOND)],
  ] as const;

  return (
    <div className="mt-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        {typeof gracePeriodDays === "number" && (
          <p className="text-xs font-semibold text-amber-800">
            Grace period: {gracePeriodDays} days
          </p>
        )}
        {formattedDeadline && (
          <p className="text-xs text-slate-500">
            Ends: <time dateTime={deadline}>{formattedDeadline}</time>
          </p>
        )}
      </div>

      {remaining === 0 ? (
        <p
          role="status"
          className="mt-3 flex items-center gap-2 text-sm font-semibold text-rose-700"
        >
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Your grace period has ended. Checking your status...
        </p>
      ) : (
        <div
          role="timer"
          aria-label="Grace period countdown"
          className="mt-3 grid grid-cols-4 gap-2"
        >
          {parts.map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-amber-100 bg-white px-2 py-3 text-center shadow-sm"
            >
              <p className="bg-linear-to-b from-amber-500 to-orange-600 bg-clip-text text-xl font-bold tabular-nums text-transparent">
                {pad(value)}
              </p>
              <p className="mt-1 text-[10px] font-medium text-amber-700 sm:text-xs">
                {label}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OverviewSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading program overview"
      className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white"
    >
      <div className="h-1.5 bg-slate-200" />
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="h-5 w-44 rounded bg-slate-200" />
            <div className="h-3 w-64 max-w-full rounded bg-slate-100" />
          </div>
          <div className="h-7 w-24 rounded-full bg-slate-100" />
        </div>
        <div className="mt-6 h-2.5 w-full rounded-full bg-slate-100" />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SKELETON_ITEMS.map((item) => (
            <div
              key={item}
              className="h-20 rounded-xl bg-slate-100 last:col-span-2 sm:last:col-span-1"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

interface OverviewErrorProps {
  onRetry: () => void;
  isRetrying: boolean;
}

function OverviewError({ onRetry, isRetrying }: OverviewErrorProps) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-5 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
          <AlertCircle size={20} aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold text-rose-800">
            Couldn&apos;t load your program overview
          </p>
          <p className="mt-1 text-xs text-rose-700">
            Your program days are still available below.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600 disabled:opacity-60 sm:self-auto"
      >
        <RefreshCw
          className={`h-3.5 w-3.5 ${isRetrying ? "animate-spin" : ""}`}
          aria-hidden="true"
        />
        {isRetrying ? "Retrying..." : "Try again"}
      </button>
    </div>
  );
}

interface OverviewCardProps {
  data: OverviewData;
  programId: string;
  onGraceExpire: () => void;
}

function OverviewCard({ data, programId, onGraceExpire }: OverviewCardProps) {
  const style = STATUS_STYLES[data.lifecycleStatus];
  const StatusIcon = style.icon;

  const progress =
    data.totalDays > 0
      ? Math.min(100, Math.floor((data.completedDays / data.totalDays) * 100))
      : 0;

  const dayStat: Stat =
    data.missedDay !== null
      ? {
          label: "Missed day",
          value: `Day ${data.missedDay}`,
          icon: AlertCircle,
          tone: "rose",
        }
      : {
          label: "Current day",
          value: data.currentDay !== null ? `Day ${data.currentDay}` : "—",
          icon: Target,
          tone: "violet",
        };

  const stats: Stat[] = [
    {
      label: "Total days",
      value: String(data.totalDays),
      icon: CalendarDays,
      tone: "sky",
    },
    {
      label: "Completed",
      value: String(data.completedDays),
      icon: CheckCircle2,
      tone: "emerald",
    },
    dayStat,
  ];

  return (
    <section
      aria-labelledby="program-days-overview-heading"
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className={`h-1.5 bg-linear-to-r ${style.accent}`} />

      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h2
              id="program-days-overview-heading"
              className="text-lg font-bold text-slate-900"
            >
              Your program progress
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track your progress and stay on top of your daily goals.
            </p>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${style.badge}`}
          >
            <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {style.label}
          </span>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-slate-700">
              Overall completion
            </span>
            <span className="text-sm font-bold tabular-nums text-slate-900">
              {progress}%
            </span>
          </div>

          <div
            className="h-3 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Program completion"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className={`h-full rounded-full bg-linear-to-r transition-[width] duration-500 ${style.bar}`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-700">
              {data.completedDays}
            </span>{" "}
            of {data.totalDays} days completed
          </p>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon, tone }, index) => (
            <div
              key={label}
              className={`flex items-center gap-3 rounded-xl border p-4 ${STAT_TONES[tone].tile} ${
                index === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${STAT_TONES[tone].icon}`}
              >
                <Icon size={19} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <dt className={`text-xs font-medium ${STAT_TONES[tone].label}`}>
                  {label}
                </dt>
                <dd
                  className={`mt-0.5 truncate text-xl font-bold tabular-nums ${STAT_TONES[tone].value}`}
                >
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>

        <div className={`mt-4 rounded-xl border p-4 ${style.panel}`}>
          <p className="text-sm font-semibold">{style.description}</p>

          {data.lifecycleStatus === "grace_period" && data.graceDeadlineAt && (
            <GraceCountdown
              deadline={data.graceDeadlineAt}
              gracePeriodDays={data.gracePeriodDays}
              onExpire={onGraceExpire}
            />
          )}

          {data.recoveryRequired && (
            <RecoveryCheckoutPanel
              programId={programId}
              missedDay={data.missedDay}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export function ProgramDaysOverview({ programId }: ProgramDaysOverviewProps) {
  const { data, isError, isFetching, refetch } = useQuery({
    queryKey: ["user-program-days-overview", programId],
    queryFn: async () => {
      const response =
        await userProgramDayService.getProgramDaysOverview(programId);

      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to load program overview");
      }

      return response.data;
    },
    enabled: Boolean(programId),
  });

  if (data) {
    return (
      <OverviewCard
        data={data}
        programId={programId}
        onGraceExpire={() => void refetch()}
      />
    );
  }

  if (isError) {
    return (
      <OverviewError onRetry={() => void refetch()} isRetrying={isFetching} />
    );
  }

  return <OverviewSkeleton />;
}
