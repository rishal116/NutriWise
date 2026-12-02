import type { MeetingStatus } from "@/enums/user/meeting/user-meeting.enum";

export interface UserMeetingListResponseDTO {
  id: string;
  title: string;
  nutritionist: {
    id: string;
    fullName: string;
    email: string;
    profileImage?: string;
  };
  scheduledAt: string;
  durationInMinutes: number;
  startedAt?: string;
  endedAt?: string;
  status: MeetingStatus;
}
