export interface NutritionistPlanDayListItemDTO {
  id: string;
  planId: string;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  totalActivities: number;
  requiredActivities: number;
}
