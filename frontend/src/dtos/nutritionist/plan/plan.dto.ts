import type {
  PlanCategory,
  PlanStatus,
} from "@/constants/nutritionist/plan/plan.constants";

export interface PlanDto {
  id: string;
  title: string;
  category: PlanCategory;
  description: string;
  durationDays: number;
  price: number;
  features: string[];
  status: PlanStatus;
  createdAt: string;
  updatedAt: string;
}
