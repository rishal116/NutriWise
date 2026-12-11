import { injectable } from "inversify";

import { BaseRepository } from "../common/base.repository";
import { SubscriptionPlanModel } from "../../../models/subscriptionPlan.model"; 

import type { ISubscriptionPlan } from "../../../models/subscriptionPlan.model";
import type { IPublicSubscriptionRepository } from "../../interfaces/public/IPublicSubscriptionRepository";
import type { SubscriptionAudience } from "../../../constants/common/subscription.constants";
import type { IPublicSubscriptionPlanProjection } from "../../../types/public/subscription/public-subscription.projection";

@injectable()
export class PublicSubscriptionRepository
  extends BaseRepository<ISubscriptionPlan>
  implements IPublicSubscriptionRepository
{
  constructor() {
    super(SubscriptionPlanModel);
  }

  async findPublicPlans(
    audience: SubscriptionAudience,
  ): Promise<IPublicSubscriptionPlanProjection[]> {
    return this._model
      .find({
        audience,
        status: "published",
      })
      .select({
        _id: 1,
        name: 1,
        slug: 1,
        description: 1,
        audience: 1,
        billing: 1,
        features: 1,
      })
      .sort({ "billing.amount": 1 })
      .lean<IPublicSubscriptionPlanProjection[]>()
      .exec();
  }

  async findPublicPlanDetails(
    audience: SubscriptionAudience,
    slug: string,
  ): Promise<IPublicSubscriptionPlanProjection | null> {
    return this._model
      .findOne({
        audience,
        slug,
        status: "published",
      })
      .select({
        _id: 1,
        name: 1,
        slug: 1,
        description: 1,
        audience: 1,
        billing: 1,
        features: 1,
      })
      .lean<IPublicSubscriptionPlanProjection | null>()
      .exec();
  }
}
