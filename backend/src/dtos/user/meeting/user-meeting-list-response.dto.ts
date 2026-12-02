import type { MeetingStatus } from "../../../constants/common/meeting.constants";

export class UserMeetingListResponseDTO {
  id!: string;
  title!: string;

  nutritionist!: {
    id: string;
    fullName: string;
    email: string;
    profileImage?: string;
  };

  scheduledAt!: Date;
  durationInMinutes!: number;
  startedAt?: Date;
  endedAt?: Date;
  status!: MeetingStatus;
}
