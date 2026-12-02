import type {
  MeetingCancelledBy,
  MeetingStatus,
} from "../../../constants/common/meeting.constants";

export interface MeetingDetails {
  _id: string;
  title: string;
  nutritionistId: string;
  roomId: string;

  user: {
    _id: string;
    fullName: string;
    email: string;
    profileImage?: string;
  };

  scheduledAt: Date;
  durationInMinutes: number;
  status: MeetingStatus;

  startedAt?: Date;
  endedAt?: Date;
  cancelledBy?: MeetingCancelledBy;
  cancellationReason?: string;

  createdAt: Date;
  updatedAt: Date;
}
