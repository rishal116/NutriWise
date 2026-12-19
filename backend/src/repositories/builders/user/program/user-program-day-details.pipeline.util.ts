import { Types, type PipelineStage } from "mongoose";

import { buildOwnedProgramDayStages } from "./user-program-day.base-pipeline.util";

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
                options: "$$activity.options",
                scaleConfig: "$$activity.scaleConfig",
                isRequired: "$$activity.isRequired",
                order: "$$activity.order",

                tracking: {
                  status: {
                    $ifNull: [
                      "$$activityTracking.status",
                      {
                        $cond: [
                          {
                            $eq: ["$tracking.status", "skipped"],
                          },
                          "skipped",
                          "not_started",
                        ],
                      },
                    ],
                  },
                  value: "$$activityTracking.value",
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
              $ifNull: ["$tracking.totalActivities", { $size: "$activities" }],
            },
            completedActivities: {
              $ifNull: ["$tracking.completedActivities", 0],
            },
            skippedActivities: {
              $ifNull: ["$tracking.skippedActivities", 0],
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