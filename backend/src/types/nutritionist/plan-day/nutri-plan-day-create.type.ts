import type { INutritionistPlanDay } from "../../../models/nutritionistPlanDay.model";

export type NutritionistPlanDayActivityCreateInput = Omit<
  INutritionistPlanDay["activities"][number],
  "_id"
>;

export type NutritionistPlanDayCreateInput = Omit<
  INutritionistPlanDay,
  "_id" | "createdAt" | "updatedAt" | "activities"
> & {
  activities: NutritionistPlanDayActivityCreateInput[];
};
