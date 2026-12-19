import type { GenerateNutritionistPlanDayDTO } from "../../../../dtos/nutritionist/plan-day/nutri-plan-day-generation.dto";
import type { GeneratedNutritionistPlanDayDTO } from "../../../../dtos/nutritionist/plan-day/nutri-plan-day-generated.dto";

export interface INutritionistPlanDayGenerationService {
  generatePlanDay(
    nutritionistId: string,
    input: GenerateNutritionistPlanDayDTO,
  ): Promise<GeneratedNutritionistPlanDayDTO>;
}