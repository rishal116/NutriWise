import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import { TYPES } from "../../../types/types";
import { asyncHandler } from "../../../utils/asyncHandler";
import { StatusCode } from "../../../enums/statusCode.enum";
import type { IUserActivityTrackingController } from "../../interfaces/user/IUserActivityTrackingController";
import type { IUserActivityTrackingService } from "../../../services/interfaces/user/tracking/IUserActivityTrackingService";
import type { UpdateActivityTrackingDTO } from "../../../dtos/user/tracking/update-activity-tracking.dto";
import { sendResponse } from "../../../utils/responseHandler";
import { ACTIVITY_TRACKING_MESSAGES } from "../../../constants/user/tracking/activity-tracking-messages.constants";
import { CustomError } from "../../../utils/customError";

@injectable()
export class UserActivityTrackingController implements IUserActivityTrackingController {
  constructor(
    @inject(TYPES.IUserActivityTrackingService)
    private readonly _userActivityTrackingService: IUserActivityTrackingService,
  ) {}

  startActivity = asyncHandler(async (req: Request, res: Response) => {
    const { programId, dayId, activityId } = req.params;
    const userId = req.user!.userId;

    const tracking = await this._userActivityTrackingService.startActivity(
      userId,
      programId,
      dayId,
      activityId,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      ACTIVITY_TRACKING_MESSAGES.ACTIVITY_STARTED,
      tracking,
    );
  });

  updateActivity = asyncHandler(async (req: Request, res: Response) => {
    const { programId, dayId, activityId } = req.params;
    const userId = req.user!.userId;
    const data: UpdateActivityTrackingDTO = req.body;

    const tracking = await this._userActivityTrackingService.updateActivity(
      userId,
      programId,
      dayId,
      activityId,
      data,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      ACTIVITY_TRACKING_MESSAGES.ACTIVITY_UPDATED,
      tracking,
    );
  });

  uploadActivityPhoto = asyncHandler(async (req: Request, res: Response) => {
    const { programId, dayId, activityId } = req.params;
    const userId = req.user!.userId;

    if (!req.file) {
      throw new CustomError(
        ACTIVITY_TRACKING_MESSAGES.PHOTO_REQUIRED,
        StatusCode.BAD_REQUEST,
      );
    }

    const result = await this._userActivityTrackingService.uploadActivityPhoto(
      userId,
      programId,
      dayId,
      activityId,
      req.file,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      ACTIVITY_TRACKING_MESSAGES.ACTIVITY_PHOTO_UPLOADED,
      result,
    );
  });

  skipActivity = asyncHandler(async (req: Request, res: Response) => {
    const { programId, dayId, activityId } = req.params;
    const userId = req.user!.userId;
    const { skippedReason } = req.body as { skippedReason: string };

    const tracking = await this._userActivityTrackingService.skipActivity(
      userId,
      programId,
      dayId,
      activityId,
      skippedReason,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      ACTIVITY_TRACKING_MESSAGES.ACTIVITY_SKIPPED,
      tracking,
    );
  });

  getActivityTracking = asyncHandler(async (req: Request, res: Response) => {
    const { dayId, activityId } = req.params;
    const userId = req.user!.userId;

    const tracking =
      await this._userActivityTrackingService.getActivityTracking(
        userId,
        dayId,
        activityId,
      );

    return sendResponse(
      res,
      StatusCode.OK,
      tracking
        ? ACTIVITY_TRACKING_MESSAGES.ACTIVITY_RETRIEVED
        : ACTIVITY_TRACKING_MESSAGES.ACTIVITY_NOT_FOUND,
      tracking,
    );
  });

  getDayActivityTracking = asyncHandler(async (req: Request, res: Response) => {
    const { dayId } = req.params;
    const userId = req.user!.userId;

    const tracking =
      await this._userActivityTrackingService.getDayActivityTracking(
        userId,
        dayId,
      );

    return sendResponse(
      res,
      StatusCode.OK,
      ACTIVITY_TRACKING_MESSAGES.DAY_TRACKING_RETRIEVED,
      tracking,
    );
  });
}
