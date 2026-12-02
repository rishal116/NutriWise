import type { UserMeetingDetailsResponseDTO } from "@/dtos/user/meeting/user-meeting-details-response.dto";

import { getMeetingActivity } from "./user-meeting-details.utils";

interface UserMeetingActivityCardProps {
  meeting: UserMeetingDetailsResponseDTO;
}

export default function UserMeetingActivityCard({
  meeting,
}: UserMeetingActivityCardProps) {
  const activity = getMeetingActivity(meeting);
  const cancellationReason = meeting.cancellationReason?.trim() || "";

  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Activity
      </h2>

      {activity.length === 0 && !cancellationReason ? (
        <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          No activity yet. Updates will appear here once the meeting starts.
        </p>
      ) : (
        <div className="space-y-3">
          {activity.map((item) => (
            <div
              key={item.key}
              className="flex flex-col gap-1.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                {item.icon}
                {item.label}
              </span>

              {item.time && (
                <span className="text-xs font-medium text-slate-500">
                  {item.time}
                </span>
              )}
            </div>
          ))}

          {cancellationReason && (
            <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-4">
              <p className="text-xs font-semibold text-rose-700">
                Cancellation reason
              </p>

              <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-700">
                {cancellationReason}
              </p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}