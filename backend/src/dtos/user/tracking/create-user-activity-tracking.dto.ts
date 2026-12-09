import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";

export interface CreateUserActivityTrackingDTO {
  userId: string;
  userProgramId: string;
  userProgramDayId: string;
  activityId: string;
  title: string;
  category: ProgramActivityCategory;
  valueType: ActivityValueType;
  unit?: string;
}