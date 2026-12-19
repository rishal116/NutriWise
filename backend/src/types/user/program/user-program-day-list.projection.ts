import { Types } from "mongoose";
import type { DayTrackingStatus } from "../../../constants/user/program/day-tracking-status.constants";

export interface IUserProgramDayListProjection {
  _id: Types.ObjectId;
  userProgramId: Types.ObjectId;
  dayNumber: number;
  totalActivities: number;
  requiredActivities: number;
  tracking: {
    status: DayTrackingStatus;
    completedActivities: number;
    skippedActivities: number;
    isLocked: boolean;
  } | null;
}