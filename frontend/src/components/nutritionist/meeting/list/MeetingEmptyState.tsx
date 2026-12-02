
import { CalendarX } from "lucide-react";

interface MeetingEmptyStateProps {
  hasFilters: boolean;
}

export default function MeetingEmptyState({
  hasFilters,
}: MeetingEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
      <div className="mb-4 rounded-full bg-emerald-50 p-4 text-emerald-600">
        <CalendarX size={28} />
      </div>

      <h3 className="text-lg font-semibold text-gray-900">
        {hasFilters ? "No matching meetings" : "No meetings yet"}
      </h3>

      <p className="mt-2 max-w-sm text-sm text-gray-500">
        {hasFilters
          ? "Try changing your search or filters to find meetings."
          : "Your scheduled nutrition consultation meetings will appear here."}
      </p>
    </div>
  );
}
