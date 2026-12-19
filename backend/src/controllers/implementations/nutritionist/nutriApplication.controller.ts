import { Request, Response } from "express";
import { inject, injectable } from "inversify";

import type { INutritionistApplicationService } from "../../../services/interfaces/nutritionist/INutriApplicationService";
import type { INutritionistApplicationController } from "../../interfaces/nutritionist/INutriApplicationController";

import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";

import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";

import type { NutritionistFiles } from "../../../types/nutritionist-files.type";

import { NUTRITIONIST_APPLICATION_MESSAGES } from "../../../constants/nutritionist/application/nutri-application.messages";

@injectable()
export class NutritionistApplicationController implements INutritionistApplicationController {
  constructor(
    @inject(TYPES.INutritionistApplicationService)
    private _nutritionistApplicationService: INutritionistApplicationService,
  ) {}

  getApplicationDetails = asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.user!;

    const response =
      await this._nutritionistApplicationService.getApplicationDetails(userId);

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRITIONIST_APPLICATION_MESSAGES.DETAILS_FETCHED,
      response,
    );
  });

  submitApplication = asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.user!;

    await this._nutritionistApplicationService.submitApplication({
      userId,
      body: req.body,
      files: req.files as NutritionistFiles,
    });

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRITIONIST_APPLICATION_MESSAGES.SUBMITTED,
    );
  });

  getApplicationStatus = asyncHandler(async (req: Request, res: Response) => {
    const { userId } = req.user!;

    const response =
      await this._nutritionistApplicationService.getApplicationStatus(userId);

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRITIONIST_APPLICATION_MESSAGES.STATUS_FETCHED,
      response,
    );
  });
}
