import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import type { INutriMeetingController } from "../../interfaces/nutritionist/INutriMeetingController";
import type { INutriMeetingService } from "../../../services/interfaces/nutritionist/INutriMeetingService";

import { TYPES } from "../../../types/types";
import { asyncHandler } from "../../../utils/asyncHandler";
import { StatusCode } from "../../../enums/statusCode.enum";
import { MeetingListQueryDTO } from "../../../dtos/nutritionist/meeting/meeting-list-query.dto";
import { CreateMeetingDTO } from "../../../dtos/nutritionist/meeting/create-meeting.dto";
import { UpdateMeetingDTO } from "../../../dtos/nutritionist/meeting/update-meeting.dto";
import type { MeetingStatus } from "../../../constants/common/meeting.constants";
import { NUTRI_MEETING_MESSAGES } from "../../../constants/nutritionist/meeting/meeting.messages";
import { sendResponse } from "../../../utils/responseHandler";

@injectable()
export class NutriMeetingController implements INutriMeetingController {
  constructor(
    @inject(TYPES.INutriMeetingService)
    private readonly _nutriMeetingsService: INutriMeetingService,
  ) {}

  getMeetings = asyncHandler(async (req: Request, res: Response) => {
    const nutritionistId = req.user!.userId;
    const query = req.query as unknown as MeetingListQueryDTO;

    const meetings = await this._nutriMeetingsService.getMeetings(
      nutritionistId,
      query,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_MEETING_MESSAGES.MEETINGS_FETCHED,
      meetings,
    );
  });

  getMeetingDetails = asyncHandler(async (req: Request, res: Response) => {
    const nutritionistId = req.user!.userId;
    const { meetingId } = req.params;

    const meeting = await this._nutriMeetingsService.getMeetingDetails(
      nutritionistId,
      meetingId,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_MEETING_MESSAGES.MEETING_DETAILS_FETCHED,
      meeting,
    );
  });

  createMeeting = asyncHandler(async (req: Request, res: Response) => {
    const nutritionistId = req.user!.userId;
    const data = req.body as CreateMeetingDTO;

    await this._nutriMeetingsService.createMeeting(nutritionistId, data);

    return sendResponse(
      res,
      StatusCode.CREATED,
      NUTRI_MEETING_MESSAGES.MEETING_CREATED,
    );
  });

  updateMeetingStatus = asyncHandler(async (req: Request, res: Response) => {
    const { roomId } = req.params;
    const { status } = req.body as { status: MeetingStatus };

    await this._nutriMeetingsService.updateMeetingStatus(roomId, status);

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_MEETING_MESSAGES.MEETING_STATUS_UPDATED,
    );
  });

  updateMeeting = asyncHandler(async (req: Request, res: Response) => {
    const nutritionistId = req.user!.userId;
    const { meetingId } = req.params;
    const data = req.body as UpdateMeetingDTO;

    await this._nutriMeetingsService.updateMeeting(
      nutritionistId,
      meetingId,
      data,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_MEETING_MESSAGES.MEETING_UPDATED,
    );
  });

  cancelMeeting = asyncHandler(async (req: Request, res: Response) => {
    const nutritionistId = req.user!.userId;
    const { meetingId } = req.params;
    const { cancellationReason } = req.body;

    await this._nutriMeetingsService.cancelMeeting(
      nutritionistId,
      meetingId,
      cancellationReason,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_MEETING_MESSAGES.MEETING_CANCELLED,
    );
  });
}
