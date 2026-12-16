import type { PlanCategory } from "../../../constants/nutritionist/plan/plan-category.constants";
import type { PlanStatus } from "../../../constants/nutritionist/plan/plan-status.constants";

export class PlanDTO {
  id!: string;
  title!: string;
  category!: PlanCategory;
  description!: string;
  durationDays!: number;
  price!: number;
  features!: string[];
  status!: PlanStatus;
  createdAt!: Date;
  updatedAt!: Date;
}
