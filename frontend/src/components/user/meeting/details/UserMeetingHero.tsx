import { CalendarDays, Clock, Video } from "lucide-react";

import { MeetingStatus } from "@/enums/user/meeting/user-meeting.enum";

import UserMeetingJoinPanel from "./UserMeetingJoinPanel";
import type { JoinState } from "./user-meeting-details.utils";
import { STATUS_BADGE } from "./user-meeting-details.utils";

interface UserMeetingHeroProps {
  title: string;
  nutritionistName: string;
  status: MeetingStatus;
  date: string;
  time: string;
  joinState: JoinState;
  joining: boolean;
  onJoin: () => void;
}

export default function UserMeetingHero({
  title,
  nutritionistName,
  status,
  date,
  time,
  joinState,
  joining,
  onJoin,
}: UserMeetingHeroProps) {
  return (
    <section className="relative mb-6 overflow-hidden rounded-3xl bg-linear-to-br from-emerald-950 via-emerald-900 to-emerald-800 p-5 text-white shadow-sm sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-10 h-48 w-48 rounded-full border border-white/10"
      />

      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50">
            <Video size={13} aria-hidden="true" />
            Nutritionist meeting
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
              STATUS_BADGE[status]
            }`}
          >
            {status === MeetingStatus.ONGOING && (
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
              </span>
            )}
            {status}
          </span>
        </div>

        <h1 className="mt-5 break-words text-2xl font-bold tracking-tight sm:text-3xl">
          {title}
        </h1>

        <p className="mt-2 text-sm text-emerald-100/80">
          with {nutritionistName}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-emerald-50/90">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={15} aria-hidden="true" />
            {date}
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} aria-hidden="true" />
            {time}
          </span>
        </div>

        <div className="mt-6 max-w-md">
          <UserMeetingJoinPanel
            joinState={joinState}
            joining={joining}
            onJoin={onJoin}
          />
        </div>
      </div>
    </section>
  );
}