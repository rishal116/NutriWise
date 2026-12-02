
import { CalendarDays, Clock3, Timer } from "lucide-react";

import type { MeetingDetailsResponseDTO } from "@/dtos/nutritionist/meeting/meeting-details-response.dto";

import MeetingDetailsCard from "./MeetingDetailsCard";
import MeetingDetailsTile from "./MeetingDetailsTile";
import {
  formatMeetingDate,
  formatMeetingTime,
} from "./meeting-details.utils";

interface MeetingScheduleCardProps {
  meeting: MeetingDetailsResponseDTO;
  duration: string;
}

export default function MeetingScheduleCard({
  meeting,
  duration,
}: MeetingScheduleCardProps) {
  return (
    <MeetingDetailsCard
      title="Schedule"
      subtitle="All times are shown in Indian Standard Time (IST)."
      icon={<CalendarDays size={19} />}
      iconClass="bg-emerald-50 text-emerald-700"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MeetingDetailsTile
          icon={<CalendarDays size={17} />}
          label="Date"
          value={formatMeetingDate(meeting.scheduledAt)}
        />

        <MeetingDetailsTile
          icon={<Clock3 size={17} />}
          label="Start time"
          value={formatMeetingTime(meeting.scheduledAt)}
        />

        <MeetingDetailsTile
          icon={<Timer size={17} />}
          label="Duration"
          value={duration}
        />
      </div>
    </MeetingDetailsCard>
  );
}
