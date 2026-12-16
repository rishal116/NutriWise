import type { UserProgramDayActivityResponseDTO } from "@/dtos/user/program-day/user-program-day-details.dto";

interface ReadOnlySummaryProps {
  activity: UserProgramDayActivityResponseDTO;
}

export default function ReadOnlySummary({ activity }: ReadOnlySummaryProps) {
  const { tracking } = activity;

  const value = tracking?.value;

  const hasValue = value !== undefined && value !== null && value !== "";

  const displayValue = Array.isArray(value)
    ? value.join(", ")
    : typeof value === "boolean"
      ? value
        ? "Yes"
        : "No"
      : value;

  const isPhotoValue = activity.valueType === "photo" && Array.isArray(value);

  const isSkipped = tracking?.status === "skipped";

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center gap-2">
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
            isSkipped
              ? "bg-rose-50 text-rose-600"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {isSkipped ? "Skipped" : "Completed"}
        </span>
      </div>

      {hasValue && (
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          <span className="font-bold text-emerald-700">
            Recorded: {displayValue} {activity.unit ?? ""}
          </span>
        </div>
      )}

      {isPhotoValue && (
        <div className="flex flex-wrap gap-2">
          {value.map((url, index) => (
            <a
              key={`${url}-${index}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-slate-200/80 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 hover:bg-emerald-50"
            >
              Photo {index + 1}
            </a>
          ))}
        </div>
      )}

      {(tracking.notes || tracking.skippedReason) && (
        <div className="rounded-xl border border-slate-200/80 p-3">
          {tracking.notes && (
            <p className="text-xs font-medium text-slate-600">
              {tracking.notes}
            </p>
          )}

          {tracking.skippedReason && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              Skipped: {tracking.skippedReason}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
