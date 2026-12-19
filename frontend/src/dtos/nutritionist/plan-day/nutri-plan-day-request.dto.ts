import type { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "@/constants/user/program/program-activity-category.constants";

export interface ActivityScaleLabel {
  value: number;
  label: string;
}

export interface ActivityScaleConfig {
  min: number;
  max: number;
  labels?: ActivityScaleLabel[];
}

export interface NutritionistPlanActivityDTO {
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

export interface CreateNutritionistPlanDayDTO {
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  activities: NutritionistPlanActivityDTO[];
}

export interface UpdateNutritionistPlanDayDTO {
  title?: string;
  objective?: string;
  description?: string;
  activities?: NutritionistPlanActivityDTO[];
}
