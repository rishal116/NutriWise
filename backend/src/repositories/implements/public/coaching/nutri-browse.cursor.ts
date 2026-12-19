import type { PipelineStage } from "mongoose";
import { Types } from "mongoose";
import { decodeCursor } from "../../../../utils/cursor.util";
import type { NutritionistListQueryDTO } from "../../../../dtos/user/nutri-browsing/nutri-list-query.dto";

export const NUTRITIONIST_SORT_FIELD_MAP = {
  highest_rating: "rating",
  most_experienced: "totalExperienceYears",
  most_reviewed: "totalReviews",
  newest: "createdAt",
} as const;

export type NutritionistSortBy = keyof typeof NUTRITIONIST_SORT_FIELD_MAP;

export function getNutritionistSortField(sortBy: NutritionistSortBy): string {
  return NUTRITIONIST_SORT_FIELD_MAP[sortBy];
}

export function buildNutritionistCursorMatch(
  query: NutritionistListQueryDTO,
  sortField: string,
): PipelineStage[] {
  const cursorData = decodeCursor(query.cursor);

  if (!cursorData || !Types.ObjectId.isValid(cursorData.id)) {
    return [];
  }

  const cursorValue =
    sortField === "createdAt"
      ? new Date(cursorData.value)
      : Number(cursorData.value);

  if (
    cursorValue instanceof Date
      ? Number.isNaN(cursorValue.getTime())
      : !Number.isFinite(cursorValue)
  ) {
    return [];
  }

  return [
    {
      $match: {
        $or: [
          {
            [sortField]: {
              $lt: cursorValue,
            },
          },
          {
            [sortField]: cursorValue,
            _id: {
              $lt: new Types.ObjectId(cursorData.id),
            },
          },
        ],
      },
    },
  ];
}

export function buildNutritionistSort(sortField: string): PipelineStage.Sort {
  return {
    $sort: {
      [sortField]: -1,
      _id: -1,
    },
  };
}
