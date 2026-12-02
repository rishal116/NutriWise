import { CalendarDays, Clock } from "lucide-react";

import { formatMeetingDate, formatMeetingTime } from "./MeetingListUtils";

interface MeetingMetaProps {
  label: string;
  date: string | Date;
  durationInMinutes: number;
}

export default function MeetingMeta({
  label,
  date,
  durationInMinutes,
}: MeetingMetaProps) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
      <div className="flex items-center gap-2">
        <CalendarDays size={16} />
        <span>
          {label}: {formatMeetingDate(date)}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Clock size={16} />
        <span>{formatMeetingTime(date)}</span>
      </div>

      <div>{durationInMinutes} minutes</div>
    </div>
  );
}