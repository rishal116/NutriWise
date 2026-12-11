import { inject, injectable } from "inversify";

import { TYPES } from "../../../types/types";

import type { IPublicSubscriptionService } from "../../interfaces/public/IPublicSubscriptionService";
import type { IPublicSubscriptionRepository } from "../../../repositories/interfaces/public/IPublicSubscriptionRepository";

import type { SubscriptionAudience } from "../../../constants/common/subscription.constants";

import type { PublicSubscriptionPlanResponseDTO } from "../../../dtos/public/subscription/public-subscription-plan-response.dto";
import type { PublicSubscriptionPlanDetailsResponseDTO } from "../../../dtos/public/subscription/public-subscription-plan-details-response.dto";

import { CustomError } from "../../../utils/customError";
import { StatusCode } from "../../../enums/statusCode.enum";

import { PublicSubscriptionMapper } from "../../../mappers/public/subscription/public-subscription.mapper";

import logger from "../../../utils/logger";
import { validateDto } from "../../../middlewares/validateDto.middleware";

import { GetPublicSubscriptionPlansQueryDTO } from "../../../dtos/public/subscription/public-subscription-list-query.dto";
import { GetPublicSubscriptionPlanDetailsQueryDTO } from "../../../dtos/public/subscription/public-subscription-details-query.dto";

@injectable()
export class PublicSubscriptionService implements IPublicSubscriptionService {
  constructor(
    @inject(TYPES.IPublicSubscriptionRepository)
    private readonly _subscriptionRepository: IPublicSubscriptionRepository,
  ) {}

  async getPublicPlans(
    audience: SubscriptionAudience,
  ): Promise<PublicSubscriptionPlanResponseDTO[]> {
    const validatedQuery = await validateDto(
      GetPublicSubscriptionPlansQueryDTO,
      { audience },
    );

    const plans = await this._subscriptionRepository.findPublicPlans(
      validatedQuery.audience,
    );

    const items = plans.map(PublicSubscriptionMapper.toResponse);

    logger.debug("Public subscription plans fetched and mapped", {
      audience: validatedQuery.audience,
      count: items.length,
    });

    return items;
  }

  async getPublicPlanDetails(
    audience: SubscriptionAudience,
    slug: string,
  ): Promise<PublicSubscriptionPlanDetailsResponseDTO> {
    const validatedQuery = await validateDto(
      GetPublicSubscriptionPlanDetailsQueryDTO,
      { audience, slug },
    );

    const plan =
      await this._subscriptionRepository.findPublicPlanDetails(
        validatedQuery.audience,
        validatedQuery.slug,
      );

    if (!plan) {
      throw new CustomError(
        "Subscription plan not found",
        StatusCode.NOT_FOUND,
      );
    }

    logger.debug("Public subscription plan details fetched", {
      audience: validatedQuery.audience,
      slug: validatedQuery.slug,
    });

    return PublicSubscriptionMapper.toDetailsResponse(plan);
  }
}