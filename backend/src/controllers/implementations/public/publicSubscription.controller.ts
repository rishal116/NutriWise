import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";

import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";

import type { IPublicSubscriptionService } from "../../../services/interfaces/public/IPublicSubscriptionService";
import type { IPublicSubscriptionController } from "../../interfaces/public/IPublicSubscriptionController";

import { GetPublicSubscriptionPlansQueryDTO } from "../../../dtos/public/subscription/public-subscription-list-query.dto";
import { GetPublicSubscriptionPlanDetailsQueryDTO } from "../../../dtos/public/subscription/public-subscription-details-query.dto";

import { PUBLIC_SUBSCRIPTION_MESSAGES } from "../../../constants/public/subscription/subscription-messages.constants";

@injectable()
export class PublicSubscriptionController
  implements IPublicSubscriptionController
{
  constructor(
    @inject(TYPES.IPublicSubscriptionService)
    private readonly _publicSubscriptionService: IPublicSubscriptionService,
  ) {}

  getPublicPlans = asyncHandler(
    async (req: Request, res: Response): Promise<void> => {
      const query = Object.assign(
        new GetPublicSubscriptionPlansQueryDTO(),
        req.query,
      );

      const plans = await this._publicSubscriptionService.getPublicPlans(
        query.audience,
      );

      sendResponse(
        res,
        StatusCode.OK,
        PUBLIC_SUBSCRIPTION_MESSAGES.LIST_FETCHED,
        plans,
      );
    },
  );

  getPublicPlanDetails = asyncHandler(
    async (req: Request, res: Response): Promise<void> => {
      const query = Object.assign(
        new GetPublicSubscriptionPlanDetailsQueryDTO(),
        {
          ...req.query,
          slug: req.params.slug,
        },
      );

      const plan =
        await this._publicSubscriptionService.getPublicPlanDetails(
          query.audience,
          query.slug,
        );

      sendResponse(
        res,
        StatusCode.OK,
        PUBLIC_SUBSCRIPTION_MESSAGES.DETAILS_FETCHED,
        plan,
      );
    },
  );
}