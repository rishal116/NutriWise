import type { Request, Response } from "express";
import { inject, injectable } from "inversify";

import { USER_MEETING_MESSAGES } from "../../../constants/user/meeting/meeting.messages";
import { UserMeetingListQueryDTO } from "../../../dtos/user/meeting/user-meeting-list-query.dto";
import { StatusCode } from "../../../enums/statusCode.enum";
import type { IUserMeetingController } from "../../interfaces/user/IUserMeetingController";
import type { IUserMeetingService } from "../../../services/interfaces/user/IUserMeetingService";
import { TYPES } from "../../../types/types";
import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";

@injectable()
export class UserMeetingController implements IUserMeetingController {
  constructor(
    @inject(TYPES.IUserMeetingService)
    private readonly _userMeetingsService: IUserMeetingService,
  ) {}

  getMeetings = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const query = req.query as unknown as UserMeetingListQueryDTO;

    const meetings = await this._userMeetingsService.getMeetings(userId, query);

    return sendResponse(
      res,
      StatusCode.OK,
      USER_MEETING_MESSAGES.MEETINGS_FETCHED,
      meetings,
    );
  });

  getMeetingDetails = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const { meetingId } = req.params;

    const meeting = await this._userMeetingsService.getMeetingDetails(
      userId,
      meetingId,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      USER_MEETING_MESSAGES.MEETING_DETAILS_FETCHED,
      meeting,
    );
  });

  cancelMeeting = asyncHandler(async (req: Request, res: Response) => {
    const userId = req.user!.userId;
    const { meetingId } = req.params;
    const { cancellationReason } = req.body as {
      cancellationReason: string;
    };

    await this._userMeetingsService.cancelMeeting(
      userId,
      meetingId,
      cancellationReason,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      USER_MEETING_MESSAGES.MEETING_CANCELLED,
    );
  });
}
