import { clientApi } from "@/lib/axios/clientApi";

import { PUBLIC_SUBSCRIPTION_ROUTES } from "@/routes/public/subscription.routes";

import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";

import type {
  PublicSubscriptionPlanResponseDTO,
  PublicSubscriptionPlanDetailsResponseDTO,
} from "@/dtos/public/subscription/public-subscription-response.dto";

import type { SubscriptionAudience } from "@/constants/common/subscription.constants";

export const publicSubscriptionService = {
  async getPlans(
    audience: SubscriptionAudience,
  ): Promise<ApiResponseDTO<PublicSubscriptionPlanResponseDTO[]>> {
    const { data } = await clientApi.get<
      ApiResponseDTO<PublicSubscriptionPlanResponseDTO[]>
    >(PUBLIC_SUBSCRIPTION_ROUTES.LIST, {
      params: { audience },
    });

    return data;
  },

  async getPlanDetails(
    slug: string,
    audience: SubscriptionAudience,
  ): Promise<ApiResponseDTO<PublicSubscriptionPlanDetailsResponseDTO>> {
    const { data } = await clientApi.get<
      ApiResponseDTO<PublicSubscriptionPlanDetailsResponseDTO>
    >(PUBLIC_SUBSCRIPTION_ROUTES.DETAILS(slug), {
      params: { audience },
    });

    return data;
  },
};