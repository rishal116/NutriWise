import type { IPublicSubscriptionPlanProjection } from "../../../types/public/subscription/public-subscription.projection";

import type { PublicSubscriptionPlanResponseDTO } from "../../../dtos/public/subscription/public-subscription-plan-response.dto";

import type { PublicSubscriptionPlanDetailsResponseDTO } from "../../../dtos/public/subscription/public-subscription-plan-details-response.dto";

export class PublicSubscriptionMapper {
  static toResponse(
    plan: IPublicSubscriptionPlanProjection,
  ): PublicSubscriptionPlanResponseDTO {
    return {
      id: plan._id.toString(),
      name: plan.name,
      slug: plan.slug,
      description: plan.description,
      audience: plan.audience,
      billing: {
        amount: plan.billing.amount,
        currency: plan.billing.currency,
        interval: plan.billing.interval,
      },
      features: plan.features.map((feature) => ({
        key: feature.key,
        enabled: feature.enabled,
      })),
    };
  }

  static toDetailsResponse(
    plan: IPublicSubscriptionPlanProjection,
  ): PublicSubscriptionPlanDetailsResponseDTO {
    return {
      id: plan._id.toString(),
      name: plan.name,
      slug: plan.slug,
      description: plan.description,
      audience: plan.audience,
      billing: {
        amount: plan.billing.amount,
        currency: plan.billing.currency,
        interval: plan.billing.interval,
      },
      features: plan.features.map((feature) => ({
        key: feature.key,
        enabled: feature.enabled,
      })),
    };
  }
}
