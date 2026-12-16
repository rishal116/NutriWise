
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";
import type { CreationMethod } from "../../../constants/shared/creation-method.constants";
import type { PlanDayStatus } from "../../../constants/nutritionist/plan/plan-day-status.constants";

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
  isRequired: boolean;
  order: number;
  creationMethod: CreationMethod;
}

export interface NutritionistPlanDayDetailsDTO {
  id: string;
  planId: string;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  activities: NutritionistPlanActivityDetailsDTO[];
  creationMethod: CreationMethod;
  status: PlanDayStatus;
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
