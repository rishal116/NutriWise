import { Inbox } from "lucide-react";

export default function MeetingEmptyState() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-20 text-center">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50">
        <Inbox className="text-emerald-600" size={24} />
      </div>

      <h2 className="text-base font-bold text-slate-600">
        No meetings found
      </h2>

      <p className="mt-1 text-sm text-slate-400">
        Try adjusting your filters or search
      </p>
    </div>
  );
}