import type { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";
import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";
import type { IPublicNutritionistReviewController } from "../../interfaces/public/IPublicNutriReviewController";
import type { IReviewService } from "../../../services/interfaces/public/discovery/IReviewService";
import { PUBLIC_NUTRITIONIST_REVIEW_MESSAGES } from "../../../constants/public/coaching/nutri-review.messages";

@injectable()
export class PublicNutritionistReviewController implements IPublicNutritionistReviewController {
  constructor(
    @inject(TYPES.IReviewService)
    private readonly _reviewService: IReviewService,
  ) {}

  getNutritionistReviews = asyncHandler(async (req: Request, res: Response) => {
    const { nutritionistId } = req.params;

    const data =
      await this._reviewService.getNutritionistReviews(nutritionistId);

    return sendResponse(
      res,
      StatusCode.OK,
      PUBLIC_NUTRITIONIST_REVIEW_MESSAGES.REVIEWS_RETRIEVED,
      data,
    );
  });
}
