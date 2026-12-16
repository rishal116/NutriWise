import type {
  PlanCategory,
  PlanCurrency,
  PlanStatus,
} from "@/constants/nutritionist/plan/plan.constants";

export interface NutritionistPlanListItemDto {
  id: string;
  slug: string;
  title: string;
  category: PlanCategory;
  description: string;
  durationDays: number;
  price: number;
  currency: PlanCurrency;
  features: string[];
  status: PlanStatus;
  configuredDays: number;
}
