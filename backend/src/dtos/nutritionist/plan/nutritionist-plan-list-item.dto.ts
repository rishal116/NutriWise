import type { Currency } from "../../../constants/common/currency.constants";
import type { PlanCategory } from "../../../constants/nutritionist/plan/plan-category.constants";
import type { PlanStatus } from "../../../constants/nutritionist/plan/plan-status.constants";

export interface NutritionistPlanListItemDTO {
  id: string;
  slug: string;
  title: string;
  category: PlanCategory;
  description: string;
  durationDays: number;
  price: number;
  currency: Currency;
  features: string[];
  status: PlanStatus;
  configuredDays: number;
}
