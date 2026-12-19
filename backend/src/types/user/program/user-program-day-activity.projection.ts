import { Types } from "mongoose";
import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";
import type { ActivityTrackingStatus } from "../../../constants/user/program/activity-tracking-status.constants";

export interface IUserProgramDayActivityProjection {
  _id: Types.ObjectId;
  category: ProgramActivityCategory;
  title: string;
  description?: string;
  instructions?: string;
  valueType: ActivityValueType;
  targetValue?: number;
  unit?: string;
  estimatedDurationMinutes?: number;
  scheduledTime?: string;
  options?: string[];
  scaleConfig?: {
    min: number;
    max: number;
    labels?: {
      value: number;
      label: string;
    }[];
  };
  isRequired: boolean;
  order: number;
  tracking: {
    status: ActivityTrackingStatus;
    value?: boolean | number | string | string[];
    skippedReason?: string;
    notes?: string;
    startedAt: Date | null;
    completedAt: Date | null;
  };
}
