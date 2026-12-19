import { Types } from "mongoose";
import type { DayTrackingStatus } from "../../../constants/user/program/day-tracking-status.constants";
import type { IUserProgramDayActivityProjection } from "./user-program-day-activity.projection";

export interface IUserProgramDayDetailsProjection {
  _id: Types.ObjectId;
  dayNumber: number;
  tracking: {
    _id: Types.ObjectId;
    date: Date;
    status: DayTrackingStatus;
    isLocked: boolean;
    totalActivities: number;
    completedActivities: number;
    skippedActivities: number;
    startedAt: Date | null;
    completedAt: Date | null;
    lastActivityAt: Date | null;
    userNotes?: string;
    nutritionistNotes?: string;
  };
  activities: IUserProgramDayActivityProjection[];
}
