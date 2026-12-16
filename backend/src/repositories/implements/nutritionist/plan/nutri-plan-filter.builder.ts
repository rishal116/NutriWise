import type { FilterQuery } from "mongoose";

import type { INutritionistPlan } from "../../../../models/nutritionistPlan.model";
import type { GetPlansDTO } from "../../../../dtos/nutritionist/plan/get-plans.dto";

export function buildNutritionistPlanFilter(
  nutritionistId: string,
  query: GetPlansDTO,
): FilterQuery<INutritionistPlan> {
  const { search, category, minPrice, maxPrice } = query;

  const filter: FilterQuery<INutritionistPlan> = {
    nutritionistId,
  };

  if (search?.trim()) {
    filter.title = {
      $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
  }

  if (category) {
    filter.category = category;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {
      ...(minPrice !== undefined ? { $gte: minPrice } : {}),
      ...(maxPrice !== undefined ? { $lte: maxPrice } : {}),
    };
  }

  return filter;
}
