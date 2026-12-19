import { Types } from "mongoose";
import type { PipelineStage } from "mongoose";

export const buildAdminNutritionistDetailsPipeline = (
  userId: string,
): PipelineStage[] => [
  {
    $match: {
      userId: new Types.ObjectId(userId),
      applicationStatus: {
        $in: ["pending", "approved", "rejected"],
      },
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
      "user.deletedAt": null,
    },
  },

  {
    $lookup: {
      from: "reviews",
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
      as: "reviewStats",
    },
  },

  {
    $lookup: {
      from: "userprograms",
      let: {
        nutritionistId: "$userId",
      },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                {
                  $eq: ["$nutritionistId", "$$nutritionistId"],
                },
                {
                  $eq: ["$status", "completed"],
                },
              ],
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
      as: "coachingStats",
    },
  },

  {
    $addFields: {
      totalExperienceYears: {
        $round: [
          {
            $divide: [
              {
                $sum: {
                  $map: {
                    input: { $ifNull: ["$experiences", []] },
                    as: "experience",
                    in: {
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
                  },
                },
              },
              31536000000,
            ],
          },
          1,
        ],
      },

      rating: {
        $round: [
          {
            $ifNull: [
              {
                $arrayElemAt: ["$reviewStats.rating", 0],
              },
              0,
            ],
          },
          2,
        ],
      },

      totalReviews: {
        $ifNull: [
          {
            $arrayElemAt: ["$reviewStats.totalReviews", 0],
          },
          0,
        ],
      },

      totalPeopleCoached: {
        $ifNull: [
          {
            $arrayElemAt: ["$coachingStats.totalPeopleCoached", 0],
          },
          0,
        ],
      },
    },
  },

  {
    $project: {
      _id: 1,
      userId: "$user._id",

      fullName: "$user.fullName",
      email: "$user.email",
      username: "$user.username",
      profileImage: "$user.profileImage",
      gender: "$user.gender",

      roles: "$user.roles",
      activeRole: "$user.activeRole",
      isBlocked: "$user.isBlocked",

      qualifications: 1,
      experiences: 1,
      certifications: 1,
      specializations: 1,
      languages: 1,
      bio: 1,
      resumeUrl: 1,

      availabilityStatus: 1,
      applicationStatus: 1,
      rejectionReason: 1,
      coachLevel: 1,

      rating: 1,
      totalReviews: 1,
      totalPeopleCoached: 1,
      totalExperienceYears: 1,

      createdAt: 1,
      updatedAt: 1,
    },
  },
];
