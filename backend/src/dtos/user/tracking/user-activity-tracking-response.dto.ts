import type { ActivityTrackingStatus } from "../../../constants/user/program/activity-tracking-status.constants";
import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";

export interface UserActivityTrackingResponseDTO {
  _id: string;
  userProgramDayId: string;
  activityId: string;

  title: string;
  category: ProgramActivityCategory;
  status: ActivityTrackingStatus;
  valueType: ActivityValueType;

  value?: boolean | number | string | string[];
  unit?: string;
  skippedReason?: string;
  notes?: string;

  startedAt: Date | null;
  completedAt: Date | null;
}