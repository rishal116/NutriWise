import { inject, injectable } from "inversify";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";
import { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";
import {
  CreateNutritionistPlanDayDTO,
  UpdateNutritionistPlanDayDTO,
} from "../../../dtos/nutritionist/plan-day/nutri-plan-day-request.dto";
import { NutritionistPlanDayListQueryDTO } from "../../../dtos/nutritionist/plan-day/nutri-plan-day-list-query.dto";
import type { NutritionistPlanDayListItemDTO } from "../../../dtos/nutritionist/plan-day/nutri-plan-day-list-item.dto";
import type { NutritionistPlanDayDetailsDTO } from "../../../dtos/nutritionist/plan-day/nutri-plan-day-details.dto";
import type { INutritionistPlanDayRepository } from "../../../repositories/interfaces/nutritionist/INutriPlanDayRepository";
import type { INutritionistPlanRepository } from "../../../repositories/interfaces/nutritionist/INutriPlanRepository";
import type { INutritionistPlanDayService } from "../../interfaces/nutritionist/INutriPlanDayService";
import { NutritionistPlanDayListItemMapper } from "../../../mappers/nutritionist/plan-day/nutri-plan-day-list-item.mapper";
import { NutritionistPlanDayDetailsMapper } from "../../../mappers/nutritionist/plan-day/nutri-plan-day-details.mapper";
import { validateDto } from "../../../middlewares/validateDto.middleware";
import { CustomError } from "../../../utils/customError";
import { toObjectId } from "../../../utils/object-id.util";
import logger from "../../../utils/logger";

@injectable()
export class NutritionistPlanDayService implements INutritionistPlanDayService {
  constructor(
    @inject(TYPES.INutriPlanDayRepository)
    private readonly _nutritionistPlanDayRepository: INutritionistPlanDayRepository,

    @inject(TYPES.INutritionistPlanRepository)
    private readonly _nutritionistPlanRepository: INutritionistPlanRepository,
  ) {}

  private async ensurePlanOwnership(
    nutritionistId: ReturnType<typeof toObjectId>,
    planId: ReturnType<typeof toObjectId>,
  ): Promise<void> {
    const exists = await this._nutritionistPlanRepository.exists({
      _id: planId,
      nutritionistId,
    });

    if (!exists) {
      throw new CustomError(
        "Nutritionist plan not found",
        StatusCode.NOT_FOUND,
      );
    }
  }

  async browsePlanDays(
    nutritionistId: string,
    planId: string,
    query: NutritionistPlanDayListQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<NutritionistPlanDayListItemDTO>> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist ID");
    const planObjectId = toObjectId(planId, "plan ID");

    logger.debug(
      `Fetching nutritionist plan days. nutritionistId=${nutritionistId}, planId=${planId}`,
    );

    const validatedQuery = await validateDto(
      NutritionistPlanDayListQueryDTO,
      query,
    );

    await this.ensurePlanOwnership(nutritionistObjectId, planObjectId);

    const result = await this._nutritionistPlanDayRepository.browsePlanDays(
      nutritionistObjectId,
      planObjectId,
      validatedQuery,
    );

    logger.info(
      `Fetched ${result.items.length} nutritionist plan days. nutritionistId=${nutritionistId}, planId=${planId}`,
    );

    return new InfiniteScrollResponseDTO(
      result.items.map((item) => NutritionistPlanDayListItemMapper.toDTO(item)),
      result.nextCursor,
      result.hasMore,
    );
  }

  async getPlanDayDetails(
    nutritionistId: string,
    planId: string,
    dayNumber: number,
  ): Promise<NutritionistPlanDayDetailsDTO> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist ID");
    const planObjectId = toObjectId(planId, "plan ID");

    logger.debug(
      `Fetching nutritionist plan day details. nutritionistId=${nutritionistId}, planId=${planId}, dayNumber=${dayNumber}`,
    );

    const day = await this._nutritionistPlanDayRepository.findPlanDayDetails(
      nutritionistObjectId,
      planObjectId,
      dayNumber,
    );

    if (!day) {
      throw new CustomError("Plan day not found", StatusCode.NOT_FOUND);
    }

    logger.info(
      `Successfully fetched nutritionist plan day details. planId=${planId}, dayNumber=${dayNumber}`,
    );

    return NutritionistPlanDayDetailsMapper.toDTO(day);
  }

  async createPlanDay(
    nutritionistId: string,
    planId: string,
    dto: CreateNutritionistPlanDayDTO,
  ): Promise<void> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist ID");
    const planObjectId = toObjectId(planId, "plan ID");

    const validatedDTO = await validateDto(CreateNutritionistPlanDayDTO, dto);

    logger.debug(
      `Creating nutritionist plan day. nutritionistId=${nutritionistId}, planId=${planId}`,
    );

    const plan = await this._nutritionistPlanRepository.findOne({
      _id: planObjectId,
      nutritionistId: nutritionistObjectId,
    });

    if (!plan) {
      throw new CustomError(
        "Nutritionist plan not found",
        StatusCode.NOT_FOUND,
      );
    }

    if (validatedDTO.dayNumber > plan.durationDays) {
      throw new CustomError(
        `Day number cannot exceed the plan duration of ${plan.durationDays} days`,
        StatusCode.BAD_REQUEST,
      );
    }

    const existingDay = await this._nutritionistPlanDayRepository.exists({
      planId: planObjectId,
      dayNumber: validatedDTO.dayNumber,
    });

    if (existingDay) {
      throw new CustomError(
        `Day ${validatedDTO.dayNumber} already exists in this plan`,
        StatusCode.CONFLICT,
      );
    }
    const create = {
      ...validatedDTO,
      planId: planObjectId,
    };

    const createdPlanDay =
      await this._nutritionistPlanDayRepository.createPlanDay(create);

    if (!createdPlanDay) {
      throw new CustomError(
        "Failed to create nutritionist plan day.",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }

    logger.info(
      `Successfully created nutritionist plan day. planId=${planId}, dayNumber=${validatedDTO.dayNumber}`,
    );
  }

  async updatePlanDay(
    nutritionistId: string,
    planId: string,
    dayNumber: number,
    dto: UpdateNutritionistPlanDayDTO,
  ): Promise<void> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist ID");
    const planObjectId = toObjectId(planId, "plan ID");

    const validatedDTO = await validateDto(UpdateNutritionistPlanDayDTO, dto);

    logger.debug(
      `Updating nutritionist plan day. nutritionistId=${nutritionistId}, planId=${planId}, dayNumber=${dayNumber}`,
    );

    await this.ensurePlanOwnership(nutritionistObjectId, planObjectId);

    const updatedCount = await this._nutritionistPlanDayRepository.updateOne(
      {
        planId: planObjectId,
        dayNumber,
      },
      {
        $set: validatedDTO,
      },
    );

    if (updatedCount === 0) {
      throw new CustomError("Plan day not found", StatusCode.NOT_FOUND);
    }

    logger.info(
      `Successfully updated nutritionist plan day. planId=${planId}, dayNumber=${dayNumber}`,
    );
  }

  async publishPlanDay(
    nutritionistId: string,
    planId: string,
    dayNumber: number,
  ): Promise<void> {
    const nutritionistObjectId = toObjectId(nutritionistId, "nutritionist ID");
    const planObjectId = toObjectId(planId, "plan ID");

    logger.debug(
      `Publishing nutritionist plan day. nutritionistId=${nutritionistId}, planId=${planId}, dayNumber=${dayNumber}`,
    );

    await this.ensurePlanOwnership(nutritionistObjectId, planObjectId);

    const day = await this._nutritionistPlanDayRepository.findOne({
      planId: planObjectId,
      dayNumber,
    });

    if (!day) {
      throw new CustomError("Plan day not found", StatusCode.NOT_FOUND);
    }

    if (day.status !== "draft") {
      throw new CustomError(
        "Only draft plan days can be published",
        StatusCode.BAD_REQUEST,
      );
    }

    const updatedCount = await this._nutritionistPlanDayRepository.updateOne(
      {
        _id: day._id,
        status: "draft",
      },
      {
        $set: {
          status: "published",
          approvedAt: new Date(),
        },
      },
    );

    if (updatedCount === 0) {
      throw new CustomError(
        "Unable to publish plan day. Its status may have changed.",
        StatusCode.CONFLICT,
      );
    }

    logger.info(
      `Successfully published nutritionist plan day. planId=${planId}, dayNumber=${dayNumber}`,
    );
  }
}
