import type { INutritionistPlanDay } from "../../../models/nutritionistPlanDay.model";

export type NutritionistPlanDayCreateInput = Omit<
  INutritionistPlanDay,
  "_id" | "createdAt" | "updatedAt" | "activities" | "creationMethod" | "status"
> & {
  activities: Omit<
    INutritionistPlanDay["activities"][number],
    "_id" | "creationMethod"
  >[];
};
