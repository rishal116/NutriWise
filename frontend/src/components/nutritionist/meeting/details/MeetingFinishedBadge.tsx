
import { CheckCircle2, XCircle } from "lucide-react";

interface MeetingFinishedBadgeProps {
  completed: boolean;
}

export default function MeetingFinishedBadge({
  completed,
}: MeetingFinishedBadgeProps) {
  return (
    <div className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-500">
      {completed ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
      {completed ? "Meeting completed" : "Meeting cancelled"}
    </div>
  );
}
