import { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { plainToInstance } from "class-transformer";

import { TYPES } from "../../../types/types";
import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";
import { StatusCode } from "../../../enums/statusCode.enum";

import { INutriClientController } from "../../interfaces/nutritionist/INutriClientController";
import { INutriClientService } from "../../../services/interfaces/nutritionist/INutriClientService";

import {
  ClientSortBy,
  ClientStatusFilter,
  GetClientsQueryDTO,
} from "../../../dtos/nutritionist/client/client-request.dto";
import { GetMeetingEligibleClientsQueryDTO } from "../../../dtos/nutritionist/client/meeting-eligible-clients-query.dto";

import { NUTRI_CLIENT_MESSAGES } from "../../../constants/nutritionist/client/client.messages";
import { GetClientProgramHealthParamsDTO } from "../../../dtos/nutritionist/client/client-program-health-params.dto";

@injectable()
export class NutriClientController implements INutriClientController {
  constructor(
    @inject(TYPES.INutriClientService)
    private readonly _nutriClientService: INutriClientService,
  ) {}

  getClients = asyncHandler(async (req: Request, res: Response) => {
    const nutritionistId = req.user!.userId;

    const query: GetClientsQueryDTO = {
      limit: Number(req.query.limit) || 10,
      status: req.query.status as ClientStatusFilter,
      sortBy: req.query.sortBy as ClientSortBy,
    };

    const clients = await this._nutriClientService.getClients(
      nutritionistId,
      query,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_CLIENT_MESSAGES.CLIENTS_RETRIEVED,
      clients,
    );
  });

  getClientDetails = asyncHandler(async (req: Request, res: Response) => {
    const { clientId } = req.params;
    const nutritionistId = req.user!.userId;

    const client = await this._nutriClientService.getClientDetails(
      nutritionistId,
      { clientId },
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_CLIENT_MESSAGES.CLIENT_DETAILS_RETRIEVED,
      client,
    );
  });

  getMeetingEligibleClients = asyncHandler(
    async (req: Request, res: Response) => {
      const nutritionistId = req.user!.userId;

      const query = plainToInstance(
        GetMeetingEligibleClientsQueryDTO,
        req.query,
      );

      const clients = await this._nutriClientService.getMeetingEligibleClients(
        nutritionistId,
        query,
      );

      return sendResponse(
        res,
        StatusCode.OK,
        NUTRI_CLIENT_MESSAGES.MEETING_ELIGIBLE_CLIENTS_RETRIEVED,
        clients,
      );
    },
  );

  getClientProgramHealth = asyncHandler(async (req: Request, res: Response) => {
    const nutritionistId = req.user!.userId;

    const params: GetClientProgramHealthParamsDTO = {
      clientId: req.params.clientId,
      userProgramId: req.params.userProgramId,
    };

    const health = await this._nutriClientService.getClientProgramHealth(
      nutritionistId,
      params,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRI_CLIENT_MESSAGES.CLIENT_PROGRAM_HEALTH_RETRIEVED,
      health,
    );
  });
}
