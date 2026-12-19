import {
  PlanCategory,
  PlanCurrency,
  PlanStatus,
} from "@/constants/nutritionist/plan/plan.constants";

export interface NutritionistPlanDTO {
  id: string;
  nutritionistId: string;

  slug: string;
  title: string;
  category: PlanCategory;
  description: string;

  durationDays: number;

  price: number;
  currency: PlanCurrency;

  features: string[];

  status: PlanStatus;

  createdAt: Date;
  updatedAt: Date;
}
