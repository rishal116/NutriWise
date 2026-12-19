import { Types, type PipelineStage } from "mongoose";

import type { NutritionistPlanDayListProjection } from "../../../../types/nutritionist/plan-day/nutri-plan-day-list.projection";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import { decodeCursor, encodeCursor } from "../../../../utils/cursor.util";
import type { NutritionistPlanDaySort } from "../../../../dtos/nutritionist/plan-day/nutri-plan-day-list-query.dto";

type PlanDayCursor = NonNullable<ReturnType<typeof decodeCursor>>;

type PlanDaySortField = "dayNumber" | "createdAt";
type SortOrder = 1 | -1;

interface PlanDayCardWithCursor extends NutritionistPlanDayListProjection {
  cursorId: Types.ObjectId;
  cursorValue: number | Date;
}

interface CursorMatchParams {
  cursorData: PlanDayCursor;
  field: PlanDaySortField;
  order: SortOrder;
}

export const getNutritionistPlanDayCursor = (
  cursor: string | undefined,
): PlanDayCursor | null => {
  return cursor ? decodeCursor(cursor) : null;
};

export const buildNutritionistPlanDayCursorMatch = ({
  cursorData,
  field,
  order,
}: CursorMatchParams): PipelineStage.Match => {
  const cursorValue =
    field === "createdAt"
      ? new Date(String(cursorData.value))
      : Number(cursorData.value);

  const cursorId = new Types.ObjectId(cursorData.id);
  const operator = order === -1 ? "$lt" : "$gt";

  return {
    $match: {
      $or: [
        {
          [field]: {
            [operator]: cursorValue,
          },
        },
        {
          [field]: cursorValue,
          _id: {
            [operator]: cursorId,
          },
        },
      ],
    },
  };
};

export const buildNutritionistPlanDayPaginationResult = (
  results: PlanDayCardWithCursor[],
  pageLimit: number,
  sort: NutritionistPlanDaySort,
): CursorPaginationResult<NutritionistPlanDayListProjection> => {
  const hasMore = results.length > pageLimit;
  const items = hasMore ? results.slice(0, pageLimit) : results;

  const lastItem = items.at(-1);

  const nextCursor =
    hasMore && lastItem
      ? encodeCursor({
          id: lastItem.cursorId.toString(),
          value:
            lastItem.cursorValue instanceof Date
              ? lastItem.cursorValue.toISOString()
              : lastItem.cursorValue,
          sortKey: sort,
        })
      : null;

  const cleanItems = items.map(
    ({ cursorId: _cursorId, cursorValue: _cursorValue, ...item }) => item,
  );

  return {
    items: cleanItems,
    nextCursor,
    hasMore,
  };
};
