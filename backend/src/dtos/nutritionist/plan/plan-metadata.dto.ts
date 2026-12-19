import { NutritionistPricingDTO } from "./nutritionist-pricing.dto";
import { PlanCategory } from "../../../constants/nutritionist/plan/plan-category.constants";

export class PlanMetadataDTO {
  pricing!: NutritionistPricingDTO;
  allowedCategories!: PlanCategory[];
}