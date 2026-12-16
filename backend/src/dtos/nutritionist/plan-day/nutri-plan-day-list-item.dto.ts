import type { CreationMethod } from "../../../constants/shared/creation-method.constants";
import type { PlanDayStatus } from "../../../constants/nutritionist/plan/plan-day-status.constants";

export interface NutritionistPlanDayListItemDTO {
  id: string;
  planId: string;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  totalActivities: number;
  requiredActivities: number;
  creationMethod: CreationMethod;
  status: PlanDayStatus;
  approvedAt?: Date;
}
