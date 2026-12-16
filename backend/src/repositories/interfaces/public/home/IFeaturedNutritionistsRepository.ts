import type { PublicHomeNutritionist } from "../../../../types/public/home/public-home-nutritionist.type";

export interface IFeaturedNutritionistsRepository {
  findFeaturedNutritionists(): Promise<PublicHomeNutritionist[]>;
}
