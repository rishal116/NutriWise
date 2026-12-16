import type { PlanCategory } from "@/constants/nutritionist/plan/plan.constants";

export interface CreatePlanDto {
  title: string;
  category: PlanCategory;
  description: string;
  durationDays: number;
  price: number;
  features: string[];
}
