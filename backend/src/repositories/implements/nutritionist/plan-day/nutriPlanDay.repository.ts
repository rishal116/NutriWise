import { injectable } from "inversify";
import type { Types } from "mongoose";
import { NutritionistPlanDayModel } from "../../../../models/nutritionistPlanDay.model";
import type { INutritionistPlanDay } from "../../../../models/nutritionistPlanDay.model";
import { BaseRepository } from "../../common/base.repository";
import type { INutritionistPlanDayRepository } from "../../../interfaces/nutritionist/INutriPlanDayRepository";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import type { NutritionistPlanDayCreateInput } from "../../../../types/nutritionist/plan-day/nutri-plan-day-create.type";
import type { NutritionistPlanDayListProjection } from "../../../../types/nutritionist/plan-day/nutri-plan-day-list.projection";
import type { NutritionistPlanDayDetailsProjection } from "../../../../types/nutritionist/plan-day/nutri-plan-day-details.projection";
import {
  NutritionistPlanDaySort,
  type NutritionistPlanDayListQueryDTO,
} from "../../../../dtos/nutritionist/plan-day/nutri-plan-day-list-query.dto";
import {
  buildNutritionistPlanDayBrowsePipeline,
  buildNutritionistPlanDayDetailsPipeline,
} from "./nutri-plan-day-pipeline.builder";
import {
  buildNutritionistPlanDayPaginationResult,
  getNutritionistPlanDayCursor,
} from "./nutri-plan-day-pagination.util";

@injectable()
export class NutritionistPlanDayRepository
  extends BaseRepository<INutritionistPlanDay>
  implements INutritionistPlanDayRepository
{
  constructor() {
    super(NutritionistPlanDayModel);
  }

  async countDaysByPlanIds(
    planIds: Types.ObjectId[],
  ): Promise<Map<string, number>> {
    if (planIds.length === 0) {
      return new Map<string, number>();
    }

    const results = await this._model.aggregate<{
      _id: Types.ObjectId;
      count: number;
    }>([
      {
        $match: {
          planId: {
            $in: planIds,
          },
        },
      },
      {
        $group: {
          _id: "$planId",
          count: {
            $sum: 1,
          },
        },
      },
    ]);

    return new Map(results.map(({ _id, count }) => [_id.toString(), count]));
  }

  async browsePlanDays(
    nutritionistId: Types.ObjectId,
    planId: Types.ObjectId,
    query: NutritionistPlanDayListQueryDTO,
  ): Promise<CursorPaginationResult<NutritionistPlanDayListProjection>> {
    const {
      limit = 12,
      search,
      dayNumber,
      sort = NutritionistPlanDaySort.DAY_ASC,
      cursor,
    } = query;

    const pageLimit = Math.min(Math.max(Math.trunc(limit), 1), 50);
    const cursorData = getNutritionistPlanDayCursor(cursor);

    const pipeline = buildNutritionistPlanDayBrowsePipeline({
      planId,
      nutritionistId,
      search,
      dayNumber,
      cursorData,
      sort,
      pageLimit,
    });

    const results = await this._model.aggregate<
      NutritionistPlanDayListProjection & {
        cursorId: Types.ObjectId;
        cursorValue: number | Date;
      }
    >(pipeline);

    return buildNutritionistPlanDayPaginationResult(results, pageLimit, sort);
  }

  async findPlanDayDetails(
    nutritionistId: Types.ObjectId,
    planId: Types.ObjectId,
    dayNumber: number,
  ): Promise<NutritionistPlanDayDetailsProjection | null> {
    const pipeline = buildNutritionistPlanDayDetailsPipeline(
      nutritionistId,
      planId,
      dayNumber,
    );

    const [day] =
      await this._model.aggregate<NutritionistPlanDayDetailsProjection>(
        pipeline,
      );

    return day ?? null;
  }

  async createPlanDay(
    data: NutritionistPlanDayCreateInput,
  ): Promise<INutritionistPlanDay> {
    const [createdPlanDay] = await this._model.create([data]);

    return createdPlanDay;
  }
}
