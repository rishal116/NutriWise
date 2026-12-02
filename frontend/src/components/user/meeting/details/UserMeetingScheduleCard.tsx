import { CalendarDays, Clock, Timer } from "lucide-react";

import UserMeetingInfoTile from "./UserMeetingInfoTile";

interface UserMeetingScheduleCardProps {
  date: string;
  time: string;
  duration: string;
}

export default function UserMeetingScheduleCard({
  date,
  time,
  duration,
}: UserMeetingScheduleCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
      <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        Schedule
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <UserMeetingInfoTile
          icon={<CalendarDays size={16} />}
          label="Date"
          value={date}
        />

        <UserMeetingInfoTile
          icon={<Clock size={16} />}
          label="Time"
          value={time}
        />

        <UserMeetingInfoTile
          icon={<Timer size={16} />}
          label="Duration"
          value={duration}
        />
      </div>
    </section>
  );
}