
import type { ClientProgramSummaryDTO } from "@/dtos/nutritionist/client/client-response.dto";

interface ClientProgramProgressProps {
  program: Pick<
    ClientProgramSummaryDTO,
    "currentDay" | "durationDays" | "completionPercentage"
  >;
}

export default function ClientProgramProgress({
  program,
}: ClientProgramProgressProps) {
  const durationDays = Number.isFinite(program.durationDays)
    ? Math.max(0, program.durationDays)
    : 0;

  const currentDay = Number.isFinite(program.currentDay)
    ? Math.min(durationDays, Math.max(0, program.currentDay))
    : 0;

  const percentage = Number.isFinite(program.completionPercentage)
    ? Math.min(100, Math.max(0, program.completionPercentage))
    : 0;

  const roundedPercentage = Math.round(percentage);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-500">
          Day {currentDay} of {durationDays}
        </span>

        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold tabular-nums text-emerald-700">
          {roundedPercentage}%
        </span>
      </div>

      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="Program completion"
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
    </div>
  );
}
