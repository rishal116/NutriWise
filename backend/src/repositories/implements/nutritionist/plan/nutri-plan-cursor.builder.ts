import { Types, type FilterQuery } from "mongoose";

import type { INutritionistPlan } from "../../../../models/nutritionistPlan.model";
import type { CursorData } from "../../../../types/cursor.types";
import type { NutritionistPlanSortConfig } from "../../../../constants/nutritionist/plan/nutritionist-plan-sort.constants";
import { decodeCursor } from "../../../../utils/cursor.util";

const INVALID_CURSOR_MESSAGE = "Invalid pagination cursor.";

export function applyNutritionistPlanCursor(
  filter: FilterQuery<INutritionistPlan>,
  cursor: string | undefined,
  sortConfig: NutritionistPlanSortConfig,
): void {
  if (!cursor) return;

  const decodedCursor: CursorData | null = decodeCursor(cursor);

  const { field, direction } = sortConfig;

  if (
    !decodedCursor ||
    decodedCursor.sortKey !== field ||
    !Types.ObjectId.isValid(decodedCursor.id)
  ) {
    throw new Error(INVALID_CURSOR_MESSAGE);
  }

  const cursorId = new Types.ObjectId(decodedCursor.id);
  const operator = direction === 1 ? "$gt" : "$lt";

  if (field === "_id") {
    filter._id = {
      [operator]: cursorId,
    };

    return;
  }

  if (typeof decodedCursor.value !== "number") {
    throw new Error(INVALID_CURSOR_MESSAGE);
  }

  filter.$or = [
    {
      [field]: {
        [operator]: decodedCursor.value,
      },
    },
    {
      [field]: decodedCursor.value,
      _id: {
        [operator]: cursorId,
      },
    },
  ];
}
