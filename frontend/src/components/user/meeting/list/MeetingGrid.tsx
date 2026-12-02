import type { UserMeetingListResponseDTO } from "@/dtos/user/meeting/user-meeting-list-response.dto";

import MeetingCard from "./MeetingCard";

interface MeetingGridProps {
  meetings: UserMeetingListResponseDTO[];
  brokenImageIds: Set<string>;
  onImageError: (id: string) => void;
}

export default function MeetingGrid({
  meetings,
  brokenImageIds,
  onImageError,
}: MeetingGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {meetings.map((meeting) => (
        <MeetingCard
          key={meeting.id}
          meeting={meeting}
          imageBroken={brokenImageIds.has(meeting.id)}
          onImageError={onImageError}
        />
      ))}
    </div>
  );
}