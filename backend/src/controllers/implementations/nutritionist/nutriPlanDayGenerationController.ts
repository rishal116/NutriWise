import type { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { plainToInstance } from "class-transformer";

import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";

import type { INutritionistPlanDayGenerationController } from "../../interfaces/nutritionist/INutriPlanDayGenerationController";
import type { INutritionistPlanDayGenerationService } from "../../../services/interfaces/nutritionist/plan-day/INutriPlanDayGenerationService";

import { GenerateNutritionistPlanDayDTO } from "../../../dtos/nutritionist/plan-day/nutri-plan-day-generation.dto";

import { NUTRITIONIST_PLAN_DAY_MESSAGES } from "../../../constants/nutritionist/plan-day/nutritionist-plan-day-messages.constants";
import { asyncHandler } from "../../../utils/asyncHandler";
import { sendResponse } from "../../../utils/responseHandler";

@injectable()
export class NutritionistPlanDayGenerationController implements INutritionistPlanDayGenerationController {
  constructor(
    @inject(TYPES.INutritionistPlanDayGenerationService)
    private readonly _generationService: INutritionistPlanDayGenerationService,
  ) {}

  generatePlanDay = asyncHandler(async (req: Request, res: Response) => {
    const { userId: nutritionistId } = req.user!;

    const payload = plainToInstance(GenerateNutritionistPlanDayDTO, {
      ...req.body,
      planId: req.params.planId,
    });

    const generatedDay = await this._generationService.generatePlanDay(
      nutritionistId,
      payload,
    );

    return sendResponse(
      res,
      StatusCode.OK,
      NUTRITIONIST_PLAN_DAY_MESSAGES.GENERATED,
      generatedDay,
    );
  });
}
