import { formatLabel } from "./financial-formatters";

interface AdminFinancialStatusBadgeProps {
  status: string;
}

export default function AdminFinancialStatusBadge({
  status,
}: AdminFinancialStatusBadgeProps) {
  const statusClasses: Record<string, string> = {
    paid: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    success: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
    failed: "bg-red-50 text-red-700 ring-red-600/20",
    refunded: "bg-purple-50 text-purple-700 ring-purple-600/20",
    partially_refunded: "bg-purple-50 text-purple-700 ring-purple-600/20",
    inactive: "bg-gray-50 text-gray-600 ring-gray-600/20",
  };

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        statusClasses[status] ?? "bg-gray-50 text-gray-700 ring-gray-600/20"
      }`}
    >
      {formatLabel(status)}
    </span>
  );
}
