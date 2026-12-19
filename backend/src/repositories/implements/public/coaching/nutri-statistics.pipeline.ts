import type { PipelineStage } from "mongoose";
import { APPLICATION_STATUSES } from "../../../../constants/nutritionist/profile/application.constants";
import { UserRole } from "../../../../enums/user.enum";
import { buildNutritionistStatisticsLookups } from "./nutri-browse.projection";

export function buildNutritionistStatisticsPipeline(): PipelineStage[] {
  const pipeline: PipelineStage[] = [
    {
      $match: {
        applicationStatus: APPLICATION_STATUSES[1],
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $match: {
        "user.roles": UserRole.NUTRITIONIST,
        "user.isBlocked": false,
        "user.deletedAt": null,
      },
    },
    ...buildNutritionistStatisticsLookups(),
    {
      $group: {
        _id: null,
        totalNutritionists: {
          $sum: 1,
        },
        weightedRatingTotal: {
          $sum: {
            $multiply: ["$rating", "$totalReviews"],
          },
        },
        totalReviews: {
          $sum: "$totalReviews",
        },
        totalPeopleCoached: {
          $sum: "$totalPeopleCoached",
        },
      },
    },
    {
      $project: {
        _id: 0,
        totalNutritionists: 1,
        averageRating: {
          $cond: [
            {
              $gt: ["$totalReviews", 0],
            },
            {
              $round: [
                {
                  $divide: ["$weightedRatingTotal", "$totalReviews"],
                },
                1,
              ],
            },
            0,
          ],
        },
        totalReviews: 1,
        totalPeopleCoached: 1,
      },
    },
  ];

  return pipeline;
}
