import type { SubscriptionAudience } from "../../../constants/common/subscription.constants";
import type { PublicSubscriptionPlanResponseDTO } from "../../../dtos/public/subscription/public-subscription-plan-response.dto";
import type { PublicSubscriptionPlanDetailsResponseDTO } from "../../../dtos/public/subscription/public-subscription-plan-details-response.dto";

export interface IPublicSubscriptionService {
  getPublicPlans(
    audience: SubscriptionAudience,
  ): Promise<PublicSubscriptionPlanResponseDTO[]>;

  getPublicPlanDetails(
    audience: SubscriptionAudience,
    slug: string,
  ): Promise<PublicSubscriptionPlanDetailsResponseDTO>;
}