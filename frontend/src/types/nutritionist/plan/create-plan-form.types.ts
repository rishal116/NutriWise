import type { PlanCategory } from "@/constants/nutritionist/plan/plan.constants";

export interface CreatePlanForm {
  title: string;
  category: PlanCategory | "";
  durationDays: string;
  price: string;
  description: string;
  features: string[];
}

export type CreatePlanFormErrors = Partial<
  Record<keyof CreatePlanForm, string>
>;

export interface PlanOption {
  id: string;
  label: string;
}

export interface PlanPriceLimits {
  min: number;
  maxPerDay: number;
}
