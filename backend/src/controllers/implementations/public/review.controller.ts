import type { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";
import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";
import type { IReviewController } from "../../interfaces/user/IReviewController";
import type { IReviewService } from "../../../services/interfaces/public/discovery/IReviewService";
import type { CreateReviewDTO } from "../../../dtos/user/review/create-review.dto";
import type { UpdateReviewDTO } from "../../../dtos/user/review/update-review.dto";
import { REVIEW_MESSAGES } from "../../../constants/user/coaching/review.messages";

@injectable()
export class ReviewController implements IReviewController {
  constructor(
    @inject(TYPES.IReviewService)
    private readonly _reviewService: IReviewService,
  ) {}

  createReview = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const { nutritionistId } = req.params;
    const dto = req.body as CreateReviewDTO;

    const data = await this._reviewService.createReview(
      userId,
      nutritionistId,
      dto,
    );

    return sendResponse(res, StatusCode.CREATED, REVIEW_MESSAGES.CREATED, data);
  });

  getMyReview = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const { userPlanId } = req.params;

    const data = await this._reviewService.getMyReview(userId, userPlanId);

    return sendResponse(res, StatusCode.OK, REVIEW_MESSAGES.RETRIEVED, data);
  });

  updateReview = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const { reviewId } = req.params;
    const dto = req.body as UpdateReviewDTO;

    const data = await this._reviewService.updateReview(userId, reviewId, dto);

    return sendResponse(res, StatusCode.OK, REVIEW_MESSAGES.UPDATED, data);
  });

  deleteReview = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const { reviewId } = req.params;

    await this._reviewService.deleteReview(userId, reviewId);

    return sendResponse(res, StatusCode.OK, REVIEW_MESSAGES.DELETED);
  });
}
