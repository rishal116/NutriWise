import type { Types } from "mongoose";

import type {
  MeetingCancelledBy,
  MeetingStatus,
} from "../../../constants/common/meeting.constants";

export interface MeetingDetails {
  _id: Types.ObjectId;
  title: string;

  nutritionist: {
    _id: Types.ObjectId;
    fullName: string;
    email: string;
    profileImage?: string;
  };

  roomId: string;
  scheduledAt: Date;
  durationInMinutes: number;
  status: MeetingStatus;
  startedAt?: Date;
  endedAt?: Date;
  cancelledBy?: MeetingCancelledBy;
  cancellationReason?: string;
}
