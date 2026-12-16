import type { Types } from "mongoose";

import type { IBaseRepository } from "../common/IBaseRepository";
import type { INutritionistPlanDay } from "../../../models/nutritionistPlanDay.model";
import type { NutritionistPlanDayListQueryDTO } from "../../../dtos/nutritionist/plan-day/nutri-plan-day-list-query.dto";
import type { NutritionistPlanDayListProjection } from "../../../types/nutritionist/plan-day/nutri-plan-day-list.projection";
import type { NutritionistPlanDayDetailsProjection } from "../../../types/nutritionist/plan-day/nutri-plan-day-details.projection";

import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";
import { NutritionistPlanDayCreateInput } from "../../../types/nutritionist/plan-day/nutri-plan-day-create.type";

export interface INutritionistPlanDayRepository extends IBaseRepository<INutritionistPlanDay> {
  countDaysByPlanIds(planIds: Types.ObjectId[]): Promise<Map<string, number>>;

  browsePlanDays(
    nutritionistId: Types.ObjectId,
    planId: Types.ObjectId,
    query: NutritionistPlanDayListQueryDTO,
  ): Promise<CursorPaginationResult<NutritionistPlanDayListProjection>>;

  findPlanDayDetails(
    nutritionistId: Types.ObjectId,
    planId: Types.ObjectId,
    dayNumber: number,
  ): Promise<NutritionistPlanDayDetailsProjection | null>;

  createPlanDay(
    data: NutritionistPlanDayCreateInput,
  ): Promise<INutritionistPlanDay>;
}
