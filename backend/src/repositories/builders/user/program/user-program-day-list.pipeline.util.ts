import { Types, type PipelineStage } from "mongoose";

import type { ProgramDayQueryOptions } from "./user-program-day.query.util";
import { buildOwnedProgramDayStages } from "./user-program-day.base-pipeline.util";

const buildSearchStage = (search: string): PipelineStage.Match => {
  const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const conditions: Record<string, unknown>[] = [
    {
      "activities.title": {
        $regex: escapedSearch,
        $options: "i",
      },
    },
  ];

  const searchNumber = Number(search);

  if (Number.isSafeInteger(searchNumber) && searchNumber > 0) {
    conditions.push({
      dayNumber: searchNumber,
    });
  }

  return {
    $match: {
      $or: conditions,
    },
  };
};

const buildTrackingFilters = (
  status?: string,
  locked?: boolean,
): PipelineStage[] => {
  const stages: PipelineStage[] = [];

  if (status) {
    stages.push({
      $match: {
        $expr: {
          $eq: [{ $ifNull: ["$tracking.status", "not_started"] }, status],
        },
      },
    });
  }

  if (locked !== undefined) {
    stages.push({
      $match: {
        $expr: {
          $eq: [{ $ifNull: ["$tracking.isLocked", false] }, locked],
        },
      },
    });
  }

  return stages;
};

const buildCursorStage = (
  field: "dayNumber" | "createdAt",
  order: 1 | -1,
  cursor: ProgramDayQueryOptions["cursor"],
): PipelineStage[] => {
  if (!cursor) return [];

  return [
    {
      $match: {
        $or: [
          {
            [field]:
              order === -1 ? { $lt: cursor.value } : { $gt: cursor.value },
          },
          {
            [field]: cursor.value,
            _id: order === -1 ? { $lt: cursor.id } : { $gt: cursor.id },
          },
        ],
      },
    },
  ];
};

export const buildProgramDayListPipeline = (
  userId: Types.ObjectId,
  programId: Types.ObjectId,
  options: ProgramDayQueryOptions,
  pageLimit: number,
): PipelineStage[] => {
  const stages: PipelineStage[] = [
    ...buildOwnedProgramDayStages(userId, programId),
  ];

  if (options.search) {
    stages.push(buildSearchStage(options.search));
  }

  stages.push(
    ...buildTrackingFilters(options.status, options.locked),
    ...buildCursorStage(options.field, options.order, options.cursor),
    {
      $sort: {
        [options.field]: options.order,
        _id: options.order,
      },
    },
    {
      $limit: pageLimit + 1,
    },
    {
      $project: {
        _id: 1,
        userProgramId: 1,
        dayNumber: 1,

        totalActivities: {
          $size: "$activities",
        },

        requiredActivities: {
          $size: {
            $filter: {
              input: "$activities",
              as: "activity",
              cond: {
                $eq: ["$$activity.isRequired", true],
              },
            },
          },
        },

        tracking: {
          $cond: [
            { $ne: [{ $ifNull: ["$tracking._id", null] }, null] },
            {
              status: "$tracking.status",
              completedActivities: {
                $ifNull: ["$tracking.completedActivities", 0],
              },
              skippedActivities: {
                $ifNull: ["$tracking.skippedActivities", 0],
              },
              isLocked: {
                $ifNull: ["$tracking.isLocked", false],
              },
            },
            null,
          ],
        },

        cursorId: "$_id",
        cursorValue: `$${options.field}`,
      },
    },
  );

  return stages;
};
