import type { MeetingStatus } from "../../../constants/common/meeting.constants";

export interface MeetingCard {
  _id: string;
  title: string;
  user: {
    _id: string;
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

export interface MeetingCardWithCursor extends MeetingCard {
  cursorId: string;
  cursorValue: string | Date;
}
