import { Types, type PipelineStage } from "mongoose";

import { UserProgramModel } from "../../../models/userProgram.model";
import { UserProgramDayModel } from "../../../models/userProgramDay.model";
import { UserDayTrackingModel } from "../../../models/userDayTracking.model";
import { UserActivityTrackingModel } from "../../../models/userActivityTracking.model";
import { UserProgramProgressModel } from "../../../models/userProgramProgress.model";

import type { NutriProgramDaysQueryDTO } from "../../../dtos/nutritionist/program-progress/nutri-program-days-query.dto";

import type { CursorPaginationResult } from "../../../types/common/cursor-pagination.types";

import type {
  DayActivityAggregationResult,
  ProgramDayAggregationResult,
  ProgramOverviewAggregationResult,
} from "../../../types/nutritionist/program-progress/program-progress.repository.types";

import { decodeCursor, encodeCursor } from "../../../utils/cursor.util";

import type { INutriProgramProgressRepository } from "../../interfaces/nutritionist/INutriProgramProgressRepository";

export class NutriProgramProgressRepository implements INutriProgramProgressRepository {
  async findProgramOverview(
    userProgramId: string | Types.ObjectId,
    clientId: string | Types.ObjectId,
    nutritionistId: string | Types.ObjectId,
  ): Promise<ProgramOverviewAggregationResult | null> {
    const [result] =
      await UserProgramModel.aggregate<ProgramOverviewAggregationResult>([
        {
          $match: {
            _id: new Types.ObjectId(userProgramId),
            userId: new Types.ObjectId(clientId),
            nutritionistId: new Types.ObjectId(nutritionistId),
          },
        },
        {
          $lookup: {
            from: UserProgramProgressModel.collection.name,
            let: {
              programId: "$_id",
              clientId: "$userId",
            },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $and: [
                      { $eq: ["$userProgramId", "$$programId"] },
                      { $eq: ["$userId", "$$clientId"] },
                    ],
                  },
                },
              },
              {
                $project: {
                  _id: 0,
                  totalDays: 1,
                  completedDays: 1,
                  currentDay: 1,
                  totalActivities: 1,
                  completedActivities: 1,
                  skippedActivities: 1,
                  currentStreak: 1,
                  longestStreak: 1,
                  lastCompletedDay: 1,
                },
              },
              { $limit: 1 },
            ],
            as: "progress",
          },
        },
        {
          $project: {
            _id: 1,
            userId: 1,
            nutritionistId: 1,
            userPlanId: 1,
            planId: 1,
            status: 1,
            startDate: { $ifNull: ["$startDate", null] },
            endDate: { $ifNull: ["$endDate", null] },
            durationDays: 1,
            progress: {
              $ifNull: [{ $arrayElemAt: ["$progress", 0] }, null],
            },
          },
        },
      ]).exec();

    return result ?? null;
  }

  async findProgramDays(
    userProgramId: string | Types.ObjectId,
    clientId: string | Types.ObjectId,
    nutritionistId: string | Types.ObjectId,
    query: NutriProgramDaysQueryDTO,
  ): Promise<CursorPaginationResult<ProgramDayAggregationResult> | null> {
    const programObjectId = new Types.ObjectId(userProgramId);
    const clientObjectId = new Types.ObjectId(clientId);
    const nutritionistObjectId = new Types.ObjectId(nutritionistId);

    const limit = Math.min(Math.max(query.limit || 14, 1), 30);
    const decodedCursor = decodeCursor(query.cursor);

    const cursorDayNumber =
      decodedCursor &&
      Number.isSafeInteger(Number(decodedCursor.value)) &&
      Number(decodedCursor.value) >= 1 &&
      Types.ObjectId.isValid(decodedCursor.id)
        ? Number(decodedCursor.value)
        : null;

    const cursorId =
      cursorDayNumber !== null && decodedCursor
        ? new Types.ObjectId(decodedCursor.id)
        : null;

    const dayMatch: PipelineStage.Match = {
      $match: {
        $expr: {
          $eq: ["$userProgramId", "$$programId"],
        },
      },
    };

    if (cursorDayNumber !== null && cursorId) {
      dayMatch.$match.$expr = {
        $and: [
          { $eq: ["$userProgramId", "$$programId"] },
          {
            $or: [
              { $gt: ["$dayNumber", cursorDayNumber] },
              {
                $and: [
                  { $eq: ["$dayNumber", cursorDayNumber] },
                  { $gt: ["$_id", cursorId] },
                ],
              },
            ],
          },
        ],
      };
    }

    const pipeline: PipelineStage[] = [
      {
        $match: {
          _id: programObjectId,
          userId: clientObjectId,
          nutritionistId: nutritionistObjectId,
        },
      },
      {
        $lookup: {
          from: UserProgramDayModel.collection.name,
          let: {
            programId: "$_id",
            clientId: "$userId",
          },
          pipeline: [
            dayMatch,
            { $sort: { dayNumber: 1, _id: 1 } },
            { $limit: limit + 1 },
            {
              $lookup: {
                from: UserDayTrackingModel.collection.name,
                let: {
                  programId: "$$programId",
                  clientId: "$$clientId",
                  programDayId: "$_id",
                  dayNumber: "$dayNumber",
                },
                pipeline: [
                  {
                    $match: {
                      $expr: {
                        $and: [
                          { $eq: ["$userProgramId", "$$programId"] },
                          { $eq: ["$userId", "$$clientId"] },
                          {
                            $eq: ["$userProgramDayId", "$$programDayId"],
                          },
                          { $eq: ["$dayNumber", "$$dayNumber"] },
                        ],
                      },
                    },
                  },
                  {
                    $project: {
                      _id: 0,
                      date: 1,
                      status: 1,
                      totalActivities: 1,
                      completedActivities: 1,
                      skippedActivities: 1,
                      isLocked: 1,
                    },
                  },
                  { $limit: 1 },
                ],
                as: "tracking",
              },
            },
            {
              $project: {
                _id: 1,
                dayNumber: 1,
                tracking: {
                  $ifNull: [{ $arrayElemAt: ["$tracking", 0] }, null],
                },
              },
            },
          ],
          as: "days",
        },
      },
      {
        $project: {
          _id: 0,
          days: 1,
        },
      },
    ];

    const [result] = await UserProgramModel.aggregate<{
      days: ProgramDayAggregationResult[];
    }>(pipeline).exec();

    if (!result) {
      return null;
    }

    const hasMore = result.days.length > limit;
    const items = result.days.slice(0, limit);
    const lastItem = items.at(-1);

    const nextCursor =
      hasMore && lastItem
        ? encodeCursor({
            value: lastItem.dayNumber,
            id: lastItem._id.toString(),
            sortKey: "dayNumber",
          })
        : null;

    return {
      items,
      nextCursor,
      hasMore,
    };
  }

  async findDayActivityResults(
    userProgramId: string | Types.ObjectId,
    clientId: string | Types.ObjectId,
    nutritionistId: string | Types.ObjectId,
    dayNumber: number,
  ): Promise<DayActivityAggregationResult | null> {
    const pipeline: PipelineStage[] = [
      {
        $match: {
          _id: new Types.ObjectId(userProgramId),
          userId: new Types.ObjectId(clientId),
          nutritionistId: new Types.ObjectId(nutritionistId),
        },
      },
      {
        $lookup: {
          from: UserProgramDayModel.collection.name,
          let: {
            programId: "$_id",
            clientId: "$userId",
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$userProgramId", "$$programId"] },
                    { $eq: ["$dayNumber", dayNumber] },
                  ],
                },
              },
            },
            {
              $lookup: {
                from: UserActivityTrackingModel.collection.name,
                let: {
                  programId: "$$programId",
                  clientId: "$$clientId",
                  programDayId: "$_id",
                },
                pipeline: [
                  {
                    $match: {
                      $expr: {
                        $and: [
                          { $eq: ["$userProgramId", "$$programId"] },
                          { $eq: ["$userId", "$$clientId"] },
                          {
                            $eq: ["$userProgramDayId", "$$programDayId"],
                          },
                        ],
                      },
                    },
                  },
                  {
                    $project: {
                      _id: 0,
                      activityId: 1,
                      status: 1,
                      value: 1,
                      unit: 1,
                      skippedReason: 1,
                      notes: 1,
                      startedAt: { $ifNull: ["$startedAt", null] },
                      completedAt: {
                        $ifNull: ["$completedAt", null],
                      },
                    },
                  },
                ],
                as: "activityTracking",
              },
            },
            {
              $project: {
                _id: 0,
                activities: {
                  $map: {
                    input: {
                      $sortArray: {
                        input: "$activities",
                        sortBy: { order: 1 },
                      },
                    },
                    as: "activity",
                    in: {
                      activityId: "$$activity._id",
                      title: "$$activity.title",
                      category: "$$activity.category",
                      valueType: "$$activity.valueType",
                      targetValue: "$$activity.targetValue",
                      unit: "$$activity.unit",
                      order: "$$activity.order",
                      tracking: {
                        $ifNull: [
                          {
                            $arrayElemAt: [
                              {
                                $filter: {
                                  input: "$activityTracking",
                                  as: "tracking",
                                  cond: {
                                    $eq: [
                                      "$$tracking.activityId",
                                      "$$activity._id",
                                    ],
                                  },
                                },
                              },
                              0,
                            ],
                          },
                          null,
                        ],
                      },
                    },
                  },
                },
              },
            },
            { $limit: 1 },
          ],
          as: "day",
        },
      },
      {
        $project: {
          _id: 0,
          activities: {
            $ifNull: [{ $arrayElemAt: ["$day.activities", 0] }, []],
          },
        },
      },
    ];

    const [result] =
      await UserProgramModel.aggregate<DayActivityAggregationResult>(
        pipeline,
      ).exec();

    return result ?? null;
  }
}
