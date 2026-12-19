import type { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "@/constants/user/program/program-activity-category.constants";

import type { ActivityScaleConfig } from "./nutri-plan-day-request.dto";

export interface NutritionistPlanActivityDetailsDTO {
  id: string;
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
  scaleConfig?: ActivityScaleConfig;
  isRequired: boolean;
  order: number;
}

export interface NutritionistPlanDayDetailsDTO {
  id: string;
  planId: string;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  activities: NutritionistPlanActivityDetailsDTO[];
  createdAt: Date;
  updatedAt: Date;
}
