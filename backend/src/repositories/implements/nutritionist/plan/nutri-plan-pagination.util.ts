import type { INutritionistPlan } from "../../../../models/nutritionistPlan.model";
import type { CursorData } from "../../../../types/cursor.types";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import type { NutritionistPlanSortConfig } from "../../../../constants/nutritionist/plan/nutritionist-plan-sort.constants";
import { encodeCursor } from "../../../../utils/cursor.util";

export function buildNutritionistPlanPagination(
  fetchedItems: INutritionistPlan[],
  limit: number,
  sortConfig: NutritionistPlanSortConfig,
): CursorPaginationResult<INutritionistPlan> {
  const hasMore = fetchedItems.length > limit;
  const items = hasMore ? fetchedItems.slice(0, limit) : fetchedItems;

  const lastItem = items.at(-1);

  let nextCursor: string | null = null;

  if (hasMore && lastItem) {
    const cursorData: CursorData = {
      id: lastItem._id.toString(),
      value:
        sortConfig.field === "_id"
          ? lastItem._id.toString()
          : lastItem[sortConfig.field],
      sortKey: sortConfig.field,
    };

    nextCursor = encodeCursor(cursorData);
  }

  return {
    items,
    nextCursor,
    hasMore,
  };
}
