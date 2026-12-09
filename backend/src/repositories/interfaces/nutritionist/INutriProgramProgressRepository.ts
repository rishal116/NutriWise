import { Types } from "mongoose";

import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";

import type {
  DayActivityAggregationResult,
  ProgramDayAggregationResult,
  ProgramOverviewAggregationResult,
} from "../../../types/nutritionist/program-progress/program-progress.repository.types";
import { NutriProgramDaysQueryDTO } from "../../../dtos/nutritionist/program-progress/nutri-program-days-query.dto";

export interface INutriProgramProgressRepository {
  findProgramOverview(
    userProgramId: string | Types.ObjectId,
    clientId: string | Types.ObjectId,
    nutritionistId: string | Types.ObjectId,
  ): Promise<ProgramOverviewAggregationResult | null>;

  findProgramDays(
    userProgramId: string | Types.ObjectId,
    clientId: string | Types.ObjectId,
    nutritionistId: string | Types.ObjectId,
    query: NutriProgramDaysQueryDTO,
  ): Promise<CursorPaginationResult<ProgramDayAggregationResult> | null>;

  findDayActivityResults(
    userProgramId: string | Types.ObjectId,
    clientId: string | Types.ObjectId,
    nutritionistId: string | Types.ObjectId,
    dayNumber: number,
  ): Promise<DayActivityAggregationResult | null>;
}
