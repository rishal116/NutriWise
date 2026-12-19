import { clientApi } from "@/lib/axios/clientApi";
import { PUBLIC_NUTRITIONIST_REVIEW_ROUTES } from "@/routes/public";

import type { PublicReviewResponseDTO } from "@/dtos/user/review/review.dto";
import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";

export const publicNutritionistReviewService = {
  async getNutritionistReviews(
    nutritionistId: string,
  ): Promise<PublicReviewResponseDTO[]> {
    const { data: response } = await clientApi.get<
      ApiResponseDTO<PublicReviewResponseDTO[]>
    >(PUBLIC_NUTRITIONIST_REVIEW_ROUTES.LIST(nutritionistId));

    if (response.data === undefined || response.data === null) {
      throw new Error("Failed to fetch nutritionist reviews.");
    }

    return response.data;
  },
};
