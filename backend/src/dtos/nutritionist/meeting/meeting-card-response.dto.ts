import type { MeetingStatus } from "../../../constants/common/meeting.constants";

export interface MeetingCardResponseDTO {
  id: string;
  title: string;
  user: {
    id: string;
    fullName: string;
    email: string;
    profileImage?: string;
  };
  scheduledAt: Date;
  durationInMinutes: number;
  startedAt?: Date;
  endedAt?: Date;
  status: MeetingStatus;
}
