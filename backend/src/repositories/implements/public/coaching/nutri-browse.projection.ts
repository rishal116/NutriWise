import type { PipelineStage } from "mongoose";
import { Review } from "../../../../models/review.model";
import { UserProgramModel } from "../../../../models/userProgram.model";

export function buildNutritionistStatisticsLookups(): PipelineStage[] {
  return [
    {
      $lookup: {
        from: Review.collection.name,
        let: {
          nutritionistId: "$userId",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $and: [
                  {
                    $eq: ["$nutritionist", "$$nutritionistId"],
                  },
                  {
                    $eq: ["$isDeleted", false],
                  },
                ],
              },
            },
          },
          {
            $group: {
              _id: null,
              rating: {
                $avg: "$rating",
              },
              totalReviews: {
                $sum: 1,
              },
            },
          },
        ],
        as: "reviewStatistics",
      },
    },
    {
      $lookup: {
        from: UserProgramModel.collection.name,
        let: {
          nutritionistId: "$userId",
        },
        pipeline: [
          {
            $match: {
              $expr: {
                $eq: ["$nutritionistId", "$$nutritionistId"],
              },
            },
          },
          {
            $group: {
              _id: "$userId",
            },
          },
          {
            $count: "totalPeopleCoached",
          },
        ],
        as: "coachingStatistics",
      },
    },
    {
      $addFields: {
        rating: {
          $ifNull: [
            {
              $arrayElemAt: ["$reviewStatistics.rating", 0],
            },
            0,
          ],
        },
        totalReviews: {
          $ifNull: [
            {
              $arrayElemAt: ["$reviewStatistics.totalReviews", 0],
            },
            0,
          ],
        },
        totalPeopleCoached: {
          $ifNull: [
            {
              $arrayElemAt: ["$coachingStatistics.totalPeopleCoached", 0],
            },
            0,
          ],
        },
      },
    },
    {
      $unset: ["reviewStatistics", "coachingStatistics"],
    },
  ];
}

export function buildTotalExperienceField(): PipelineStage.AddFields {
  return {
    $addFields: {
      totalExperienceYears: {
        $round: [
          {
            $divide: [
              {
                $sum: {
                  $map: {
                    input: {
                      $ifNull: ["$experiences", []],
                    },
                    as: "experience",
                    in: {
                      $max: [
                        0,
                        {
                          $subtract: [
                            {
                              $cond: [
                                "$$experience.isCurrent",
                                "$$NOW",
                                {
                                  $ifNull: [
                                    "$$experience.endDate",
                                    "$$experience.startDate",
                                  ],
                                },
                              ],
                            },
                            "$$experience.startDate",
                          ],
                        },
                      ],
                    },
                  },
                },
              },
              31557600000,
            ],
          },
          1,
        ],
      },
    },
  };
}

export function buildNutritionistCardProjection(): PipelineStage.Project {
  return {
    $project: {
      _id: 0,
      id: {
        $toString: "$_id",
      },
      fullName: "$user.fullName",
      username: "$user.username",
      profileImage: "$user.profileImage",
      specializations: 1,
      coachLevel: 1,
      rating: 1,
      totalReviews: 1,
      totalPeopleCoached: 1,
      totalExperienceYears: 1,
      cursorId: "$_id",
      cursorValue: "$SORT_VALUE_PLACEHOLDER",
    },
  };
}

export function buildNutritionistCardProjectionWithSort(
  sortField: string,
): PipelineStage.Project {
  return {
    $project: {
      _id: 0,
      id: {
        $toString: "$_id",
      },
      fullName: "$user.fullName",
      username: "$user.username",
      profileImage: "$user.profileImage",
      specializations: 1,
      coachLevel: 1,
      rating: 1,
      totalReviews: 1,
      totalPeopleCoached: 1,
      totalExperienceYears: 1,
      cursorId: "$_id",
      cursorValue: `$${sortField}`,
    },
  };
}
