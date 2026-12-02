import type { ProgramProgressResponseDTO } from "@/dtos/nutritionist/program-progress/program-progress-response.dto";

import { StatusBadge } from "./StatusBadge";
import { formatDate, formatStatus } from "./progress-formatters";

interface ProgramOverviewCardProps {
  overview: ProgramProgressResponseDTO;
}

export function ProgramOverviewCard({
  overview,
}: ProgramOverviewCardProps) {
  const completion = Math.min(
    100,
    Math.max(0, overview.completionPercentage),
  );

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Program status
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold capitalize text-slate-900">
              {formatStatus(overview.status)}
            </h2>

            <StatusBadge status={overview.status} />
          </div>

          <p className="mt-2 text-sm text-slate-500">
            {formatDate(overview.startDate)} – {formatDate(overview.endDate)}
          </p>
        </div>

        <div className="sm:text-right">
          <p className="text-sm text-slate-500">Overall completion</p>

          <p className="mt-1 text-3xl font-bold text-emerald-700">
            {completion}%
          </p>
        </div>
      </div>

      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-emerald-600 transition-all duration-500"
          style={{ width: `${completion}%` }}
        />
      </div>

      <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-slate-500">
        <span>
          {overview.completedDays} of {overview.totalDays} days completed
        </span>

        <span>{overview.durationDays} days total</span>
      </div>
    </section>
  );
}