import { DAY_STATUS_STYLES, formatStatus } from "./progress-formatters";

interface StatusBadgeProps {
  status: string | null;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles =
    (status && DAY_STATUS_STYLES[status]) ??
    "bg-slate-100 text-slate-600";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${styles}`}
    >
      {formatStatus(status)}
    </span>
  );
}