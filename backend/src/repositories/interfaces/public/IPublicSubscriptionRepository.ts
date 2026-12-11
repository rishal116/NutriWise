import type { IBaseRepository } from "../common/IBaseRepository";
import type { ISubscriptionPlan } from "../../../models/subscriptionPlan.model";
import type { SubscriptionAudience } from "../../../constants/common/subscription.constants";
import type { IPublicSubscriptionPlanProjection } from "../../../types/public/subscription/public-subscription.projection";

export interface IPublicSubscriptionRepository extends IBaseRepository<ISubscriptionPlan> {
  findPublicPlans(
    audience: SubscriptionAudience,
  ): Promise<IPublicSubscriptionPlanProjection[]>;

  findPublicPlanDetails(
    audience: SubscriptionAudience,
    slug: string,
  ): Promise<IPublicSubscriptionPlanProjection | null>;
}
