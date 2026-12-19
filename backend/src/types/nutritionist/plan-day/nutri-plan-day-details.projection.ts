import type { Types } from "mongoose";

import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";
import type { IActivityScaleConfig } from "../../../models/nutritionistPlanDay.model";

export interface NutritionistPlanActivityDetailsProjection {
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
  scaleConfig?: IActivityScaleConfig;
  isRequired: boolean;
  order: number;
}

export interface NutritionistPlanDayDetailsProjection {
  _id: Types.ObjectId;
  planId: Types.ObjectId;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  activities: NutritionistPlanActivityDetailsProjection[];
  createdAt: Date;
  updatedAt: Date;
}
