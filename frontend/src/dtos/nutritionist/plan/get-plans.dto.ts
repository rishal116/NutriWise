import type {
  PlanCategory,
  PlanSort,
  PlanStatus,
} from "@/constants/nutritionist/plan/plan.constants";

export interface GetPlansDto {
  cursor?: string;
  limit?: number;
  search?: string;
  category?: PlanCategory;
  minPrice?: number;
  maxPrice?: number;
  sort?: PlanSort;
  status?: PlanStatus;
}
