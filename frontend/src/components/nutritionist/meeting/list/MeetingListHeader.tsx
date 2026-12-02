import { CalendarPlus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function MeetingListHeader() {
  const router = useRouter();

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Meetings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage your nutrition consultation meetings.
        </p>
      </div>

      <button
        type="button"
        onClick={() => router.push("/nutritionist/meetings/create")}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700"
      >
        <CalendarPlus size={18} />
        Schedule Meeting
      </button>
    </div>
  );
}
