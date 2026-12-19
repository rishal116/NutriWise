import { inject, injectable } from "inversify";

import { TYPES } from "../../../../types/types";
import { StatusCode } from "../../../../enums/statusCode.enum";

import type { IAIService } from "../../../interfaces/ai/IAIService";
import type { INutritionistPlanDayGenerationService } from "../../../interfaces/nutritionist/plan-day/INutriPlanDayGenerationService";

import type { INutritionistPlanRepository } from "../../../../repositories/interfaces/nutritionist/INutriPlanRepository";
import type { INutritionistPlanDayRepository } from "../../../../repositories/interfaces/nutritionist/INutriPlanDayRepository";

import type { GenerateNutritionistPlanDayDTO } from "../../../../dtos/nutritionist/plan-day/nutri-plan-day-generation.dto";
import { GeneratedNutritionistPlanDayDTO } from "../../../../dtos/nutritionist/plan-day/nutri-plan-day-generated.dto";

import { validateDto } from "../../../../middlewares/validateDto.middleware";
import { CustomError } from "../../../../utils/customError";
import { toObjectId } from "../../../../utils/object-id.util";
import logger from "../../../../utils/logger";

import { buildNutritionistPlanDayPrompt } from "../../../../utils/ai/nutri-plan-day-prompt.util";

@injectable()
export class NutritionistPlanDayGenerationService implements INutritionistPlanDayGenerationService {
  constructor(
    @inject(TYPES.IAIService)
    private readonly _aiService: IAIService,

    @inject(TYPES.INutritionistPlanRepository)
    private readonly _nutritionistPlanRepository: INutritionistPlanRepository,

    @inject(TYPES.INutriPlanDayRepository)
    private readonly _nutritionistPlanDayRepository: INutritionistPlanDayRepository,
  ) {}

  async generatePlanDay(
    nutritionistId: string,
    input: GenerateNutritionistPlanDayDTO,
  ): Promise<GeneratedNutritionistPlanDayDTO> {
    const plan = await this._nutritionistPlanRepository.findDetailsById(
      input.planId,
      nutritionistId,
    );

    if (!plan) {
      throw new CustomError(
        "Nutritionist plan not found",
        StatusCode.NOT_FOUND,
      );
    }

    if (input.dayNumber > plan.durationDays) {
      throw new CustomError(
        `Day number cannot exceed the plan duration of ${plan.durationDays} days`,
        StatusCode.BAD_REQUEST,
      );
    }

    const planId = toObjectId(input.planId, "plan ID");

    const dayAlreadyExists = await this._nutritionistPlanDayRepository.exists({
      planId,
      dayNumber: input.dayNumber,
    });

    if (dayAlreadyExists) {
      throw new CustomError(
        "A plan day already exists for this day number",
        StatusCode.CONFLICT,
      );
    }

    const prompt = buildNutritionistPlanDayPrompt(plan, input);

    const generatedContent = await this._aiService.generateContent(prompt);

    const parsedContent = this.parseGeneratedContent(generatedContent);

    const generatedDTO = await validateDto(GeneratedNutritionistPlanDayDTO, {
      ...(parsedContent as Record<string, unknown>),
      dayNumber: input.dayNumber,
    });

    logger.info("Nutritionist plan day generated successfully", {
      nutritionistId,
      planId: input.planId,
      dayNumber: input.dayNumber,
      activityCount: generatedDTO.activities.length,
    });

    return generatedDTO;
  }

  private parseGeneratedContent(content: string): unknown {
    const cleanedContent = content
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "");

    try {
      return JSON.parse(cleanedContent) as unknown;
    } catch {
      logger.error("AI returned invalid JSON for nutritionist plan day");

      throw new CustomError(
        "AI returned an invalid response. Please try generating the day again.",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
