
import { AlertCircle, PlayCircle } from "lucide-react";

import type { MeetingDetailsResponseDTO } from "@/dtos/nutritionist/meeting/meeting-details-response.dto";

import MeetingDetailsCard from "./MeetingDetailsCard";
import { getMeetingActivity } from "./meeting-details.utils";

interface MeetingActivityCardProps {
  meeting: MeetingDetailsResponseDTO;
  isCancelled: boolean;
}

export default function MeetingActivityCard({
  meeting,
  isCancelled,
}: MeetingActivityCardProps) {
  const activity = getMeetingActivity(meeting);

  return (
    <MeetingDetailsCard
      title="Meeting activity"
      subtitle="A timeline of this consultation."
      icon={<PlayCircle size={19} />}
      iconClass="bg-sky-50 text-sky-700"
    >
      {activity.length > 0 ? (
        <ol className="space-y-4">
          {activity.map((item, index) => (
            <li key={item.key} className="flex items-start gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.tone}`}
              >
                {item.icon}
              </div>

              <div
                className={`min-w-0 flex-1 ${
                  index < activity.length - 1
                    ? "border-b border-slate-100 pb-4"
                    : ""
                }`}
              >
                <p className="text-sm font-semibold text-slate-800">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{item.time}</p>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          No activity yet. Updates will appear here once the meeting starts.
        </p>
      )}

      {isCancelled && meeting.cancellationReason?.trim() && (
        <section
          aria-labelledby="cancellation-reason-title"
          className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/70 p-4"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
              <AlertCircle size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <h3
                id="cancellation-reason-title"
                className="text-sm font-bold text-rose-900"
              >
                Cancellation reason
              </h3>

              <p className="mt-2 whitespace-pre-wrap wrap-break-word text-sm leading-6 text-rose-800">
                {meeting.cancellationReason}
              </p>
            </div>
          </div>
        </section>
      )}
    </MeetingDetailsCard>
  );
}
