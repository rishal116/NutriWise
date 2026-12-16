import type { PlanCategory } from "@/constants/nutritionist/plan/plan.constants";
import { CoachLevel } from "@/constants/nutritionist/profile/coach-level.constants";

export interface NutritionistPricingDto {
  coachLevel: CoachLevel;
  minPrice: number;
  maxPricePerDay: number;
}

export interface PlanMetadataDto {
  pricing: NutritionistPricingDto;
  allowedCategories: PlanCategory[];
}
