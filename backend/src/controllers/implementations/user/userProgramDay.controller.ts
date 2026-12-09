import type { Request, RequestHandler, Response } from "express";
import { inject, injectable } from "inversify";

import { StatusCode } from "../../../enums/statusCode.enum";
import { USER_PROGRAM_DAY_MESSAGES } from "../../../constants/user/program/user-program-day.messages";
import type { UserProgramDayListQueryDTO } from "../../../dtos/user/program/user-program-day-list-query.dto";
import { TYPES } from "../../../types/types";
import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";
import type { IUserProgramDayController } from "../../interfaces/user/IUserProgramDayController";
import type { IUserProgramDayService } from "../../../services/interfaces/user/program/IUserProgramDayService";

@injectable()
export class UserProgramDayController implements IUserProgramDayController {
  constructor(
    @inject(TYPES.IUserProgramDayService)
    private readonly _userProgramDayService: IUserProgramDayService,
  ) {}

  browseProgramDays: RequestHandler = asyncHandler(
    async (req: Request, res: Response) => {
      const { programId } = req.params;
      const userId = req.user!.userId;

      const query: UserProgramDayListQueryDTO = {
        limit: req.query.limit ? Number(req.query.limit) : undefined,
        cursor:
          typeof req.query.cursor === "string" ? req.query.cursor : undefined,
        search:
          typeof req.query.search === "string" ? req.query.search : undefined,
        status:
          typeof req.query.status === "string"
            ? (req.query.status as UserProgramDayListQueryDTO["status"])
            : undefined,
        locked:
          typeof req.query.locked === "string"
            ? req.query.locked === "true"
            : undefined,
        sort:
          typeof req.query.sort === "string"
            ? (req.query.sort as UserProgramDayListQueryDTO["sort"])
            : undefined,
      };

      const days = await this._userProgramDayService.browseProgramDays(
        userId,
        programId,
        query,
      );

      return sendResponse(
        res,
        StatusCode.OK,
        USER_PROGRAM_DAY_MESSAGES.BROWSE_SUCCESS,
        days,
      );
    },
  );

  getDayDetails: RequestHandler = asyncHandler(
    async (req: Request, res: Response) => {
      const { programId, dayNumber } = req.params;
      const userId = req.user!.userId;

      const day = await this._userProgramDayService.getDayDetails(
        userId,
        programId,
        Number(dayNumber),
      );

      return sendResponse(
        res,
        StatusCode.OK,
        USER_PROGRAM_DAY_MESSAGES.DETAILS_SUCCESS,
        day,
      );
    },
  );

  getProgramDaysOverview: RequestHandler = asyncHandler(
    async (req: Request, res: Response) => {
      const { programId } = req.params;
      const userId = req.user!.userId;

      const overview = await this._userProgramDayService.getProgramDaysOverview(
        userId,
        programId,
      );

      return sendResponse(
        res,
        StatusCode.OK,
        USER_PROGRAM_DAY_MESSAGES.OVERVIEW_SUCCESS,
        overview,
      );
    },
  );
}
