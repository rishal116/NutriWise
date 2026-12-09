import type { ActivityTrackingStatus } from "../../../constants/user/program/activity-tracking-status.constants";
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";

export class DayActivityResultResponseDTO {
  activityId!: string;
  title!: string;
  category!: ProgramActivityCategory;
  valueType!: ActivityValueType;
  targetValue?: number;
  targetUnit?: string;
  status!: ActivityTrackingStatus;
  value?: boolean | number | string | string[];
  unit?: string;
  skippedReason?: string;
  notes?: string;
  startedAt!: Date | null;
  completedAt!: Date | null;
}
