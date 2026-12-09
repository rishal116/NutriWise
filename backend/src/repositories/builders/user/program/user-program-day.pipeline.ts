
import { PipelineStage, Types } from "mongoose";

import type {
  ProgramDayQueryOptions,
} from "./user-program-day.query.util";

const buildOwnedProgramDayStages = (
  userId: Types.ObjectId,
  programId: Types.ObjectId,
): PipelineStage[] => [
  {
    $match: {
      userProgramId: programId,
    },
  },
  {
    $lookup: {
      from: "userprograms",
      localField: "userProgramId",
      foreignField: "_id",
      as: "program",
    },
  },
  {
    $unwind: "$program",
  },
  {
    $match: {
      "program.userId": userId,
    },
  },
  {
    $lookup: {
      from: "userdaytrackings",
      let: {
        programDayId: "$_id",
        programId: "$userProgramId",
      },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$userProgramDayId", "$$programDayId"] },
                { $eq: ["$userProgramId", "$$programId"] },
                { $eq: ["$userId", userId] },
              ],
            },
          },
        },
        { $limit: 1 },
      ],
      as: "trackingRecords",
    },
  },
  {
    $set: {
      tracking: {
        $arrayElemAt: ["$trackingRecords", 0],
      },
    },
  },
];

const buildSearchStage = (
  search: string,
): PipelineStage.Match | null => {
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
    conditions.push({ dayNumber: searchNumber });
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
          $eq: [
            { $ifNull: ["$tracking.status", "not_started"] },
            status,
          ],
        },
      },
    });
  }

  if (locked !== undefined) {
    stages.push({
      $match: {
        $expr: {
          $eq: [
            { $ifNull: ["$tracking.isLocked", false] },
            locked,
          ],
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
              order === -1
                ? { $lt: cursor.value }
                : { $gt: cursor.value },
          },
          {
            [field]: cursor.value,
            _id:
              order === -1
                ? { $lt: cursor.id }
                : { $gt: cursor.id },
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
    const searchStage = buildSearchStage(options.search);
    if (searchStage) stages.push(searchStage);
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
    { $limit: pageLimit + 1 },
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
              overallCompletionPercentage: {
                $cond: [
                  { $gt: ["$tracking.totalActivities", 0] },
                  {
                    $multiply: [
                      {
                        $divide: [
                          "$tracking.completedActivities",
                          "$tracking.totalActivities",
                        ],
                      },
                      100,
                    ],
                  },
                  0,
                ],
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

export const buildProgramDayDetailsPipeline = (
  userId: Types.ObjectId,
  programId: Types.ObjectId,
  dayNumber: number,
): PipelineStage[] => [
  ...buildOwnedProgramDayStages(userId, programId),
  {
    $match: {
      dayNumber,
    },
  },
  {
    $lookup: {
      from: "useractivitytrackings",
      let: {
        programDayId: "$_id",
        programId: "$userProgramId",
      },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ["$userProgramDayId", "$$programDayId"] },
                { $eq: ["$userProgramId", "$$programId"] },
                { $eq: ["$userId", userId] },
              ],
            },
          },
        },
      ],
      as: "activityTracking",
    },
  },
  {
    $set: {
      activities: {
        $map: {
          input: "$activities",
          as: "activity",
          in: {
            $let: {
              vars: {
                activityTracking: {
                  $arrayElemAt: [
                    {
                      $filter: {
                        input: "$activityTracking",
                        as: "trackedActivity",
                        cond: {
                          $eq: [
                            "$$trackedActivity.activityId",
                            "$$activity._id",
                          ],
                        },
                      },
                    },
                    0,
                  ],
                },
              },
              in: {
                _id: "$$activity._id",
                category: "$$activity.category",
                title: "$$activity.title",
                description: "$$activity.description",
                instructions: "$$activity.instructions",
                valueType: "$$activity.valueType",
                targetValue: "$$activity.targetValue",
                unit: "$$activity.unit",
                estimatedDurationMinutes:
                  "$$activity.estimatedDurationMinutes",
                scheduledTime: "$$activity.scheduledTime",
                isRequired: "$$activity.isRequired",
                order: "$$activity.order",
                tracking: {
                  status: {
                    $ifNull: [
                      "$$activityTracking.status",
                      "not_started",
                    ],
                  },
                  value: "$$activityTracking.value",
                  unit: "$$activityTracking.unit",
                  skippedReason: "$$activityTracking.skippedReason",
                  notes: "$$activityTracking.notes",
                  startedAt: {
                    $ifNull: ["$$activityTracking.startedAt", null],
                  },
                  completedAt: {
                    $ifNull: ["$$activityTracking.completedAt", null],
                  },
                },
              },
            },
          },
        },
      },
    },
  },
  {
    $project: {
      _id: 1,
      dayNumber: 1,
      tracking: {
        $cond: [
          { $ne: [{ $ifNull: ["$tracking._id", null] }, null] },
          {
            _id: "$tracking._id",
            date: "$tracking.date",
            status: "$tracking.status",
            isLocked: {
              $ifNull: ["$tracking.isLocked", false],
            },
            totalActivities: {
              $ifNull: [
                "$tracking.totalActivities",
                { $size: "$activities" },
              ],
            },
            completedActivities: {
              $ifNull: ["$tracking.completedActivities", 0],
            },
            skippedActivities: {
              $ifNull: ["$tracking.skippedActivities", 0],
            },
            overallCompletionPercentage: {
              $cond: [
                { $gt: ["$tracking.totalActivities", 0] },
                {
                  $multiply: [
                    {
                      $divide: [
                        "$tracking.completedActivities",
                        "$tracking.totalActivities",
                      ],
                    },
                    100,
                  ],
                },
                0,
              ],
            },
            startedAt: {
              $ifNull: ["$tracking.startedAt", null],
            },
            completedAt: {
              $ifNull: ["$tracking.completedAt", null],
            },
            lastActivityAt: {
              $ifNull: ["$tracking.lastActivityAt", null],
            },
            userNotes: "$tracking.userNotes",
            nutritionistNotes: "$tracking.nutritionistNotes",
          },
          null,
        ],
      },
      activities: 1,
    },
  },
];
