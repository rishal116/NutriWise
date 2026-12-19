import type { Types } from "mongoose";

export interface NutritionistPlanDayListProjection {
  _id: Types.ObjectId;
  planId: Types.ObjectId;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  totalActivities: number;
  requiredActivities: number;
}