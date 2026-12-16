import { Types } from "mongoose";

import { NutritionistPlanModel } from "../../../../models/nutritionistPlan.model";
import type { INutritionistPlan } from "../../../../models/nutritionistPlan.model";
import type { GetPlansDTO } from "../../../../dtos/nutritionist/plan/get-plans.dto";

import { BaseRepository } from "../../common/base.repository";

import type { INutritionistPlanRepository } from "../../../interfaces/nutritionist/INutriPlanRepository";

import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";

import {
  DEFAULT_NUTRITIONIST_PLAN_SORT,
  NUTRITIONIST_PLAN_SORT_CONFIG,
} from "../../../../constants/nutritionist/plan/nutritionist-plan-sort.constants";

import { buildNutritionistPlanFilter } from "./nutri-plan-filter.builder";
import { applyNutritionistPlanCursor } from "./nutri-plan-cursor.builder";
import { buildNutritionistPlanPagination } from "./nutri-plan-pagination.util";

export class NutritionistPlanRepository
  extends BaseRepository<INutritionistPlan>
  implements INutritionistPlanRepository
{
  constructor() {
    super(NutritionistPlanModel);
  }

  async findByNutritionistId(
    nutritionistId: string,
    query: GetPlansDTO,
  ): Promise<CursorPaginationResult<INutritionistPlan>> {
    const { cursor, limit, sort = "newest" } = query;

    const filter = buildNutritionistPlanFilter(nutritionistId, query);

    const sortConfig =
      NUTRITIONIST_PLAN_SORT_CONFIG[sort] ?? DEFAULT_NUTRITIONIST_PLAN_SORT;

    applyNutritionistPlanCursor(filter, cursor, sortConfig);

    const items = await this._model
      .find(filter)
      .select({
        _id: 1,
        nutritionistId: 1,
        slug: 1,
        title: 1,
        category: 1,
        description: 1,
        durationDays: 1,
        price: 1,
        currency: 1,
        features: 1,
        status: 1,
        createdAt: 1,
        updatedAt: 1,
      })
      .sort(sortConfig.sort)
      .limit(limit + 1)
      .lean<INutritionistPlan[]>()
      .exec();

    return buildNutritionistPlanPagination(items, limit, sortConfig);
  }

  async findDetailsById(
    planId: string,
    nutritionistId: string,
  ): Promise<INutritionistPlan | null> {
    if (
      !Types.ObjectId.isValid(planId) ||
      !Types.ObjectId.isValid(nutritionistId)
    ) {
      return null;
    }

    return this._model
      .findOne({
        _id: new Types.ObjectId(planId),
        nutritionistId: new Types.ObjectId(nutritionistId),
      })
      .lean<INutritionistPlan | null>()
      .exec();
  }
}
