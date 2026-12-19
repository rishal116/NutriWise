import type { INutritionistProfile } from "../../../models/nutritionistProfile.model";
import type { IBaseRepository } from "../common/IBaseRepository";

export interface INutritionistProfileRepository extends IBaseRepository<INutritionistProfile> {
  findByUserId(userId: string): Promise<INutritionistProfile | null>;

  updateByUserId(
    userId: string,
    data: Partial<INutritionistProfile>,
  ): Promise<INutritionistProfile | null>;

  updateRatingSummary(
    userId: string,
    rating: number,
    totalReviews: number,
  ): Promise<INutritionistProfile | null>;

  findCompleteProfile(userId: string): Promise<INutritionistProfile | null>;

  findApprovedByUserId(userId: string): Promise<INutritionistProfile | null>;
}
