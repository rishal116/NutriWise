import type {
  ActivityValueType,
  ProgramActivityCategory,
} from "@/types/user/program/user-program-day.types";

import type { ActivityScaleConfig } from "./nutri-plan-day-request.dto";

export interface GeneratedNutritionistPlanActivityDTO {
  category?: ProgramActivityCategory;
  title?: string;
  description?: string;
  instructions?: string;
  valueType?: ActivityValueType;
  targetValue?: number;
  unit?: string;
  estimatedDurationMinutes?: number;
  scheduledTime?: string;
  options?: string[];
  scaleConfig?: ActivityScaleConfig;
  isRequired?: boolean;
}

export interface GeneratedNutritionistPlanDayDTO {
  dayNumber: number;
  title?: string;
  objective?: string;
  description?: string;
  activities: GeneratedNutritionistPlanActivityDTO[];
}
