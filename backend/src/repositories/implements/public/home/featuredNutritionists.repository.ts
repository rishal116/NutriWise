import { injectable } from "inversify";

import type { IFeaturedNutritionistsRepository } from "../../../interfaces/public/home/IFeaturedNutritionistsRepository";

import { NutritionistProfileModel } from "../../../../models/nutritionistProfile.model";
import { UserModel } from "../../../../models/user.model";
import { UserProgramModel } from "../../../../models/userProgram.model";
import { Review } from "../../../../models/review.model";

import type { PublicHomeNutritionist } from "../../../../types/public/home/public-home-nutritionist.type";

import { HOMEPAGE_SECTION_LIMIT } from "./homepage.repository.constants";

@injectable()
export class FeaturedNutritionistsRepository implements IFeaturedNutritionistsRepository {
  async findFeaturedNutritionists(): Promise<PublicHomeNutritionist[]> {
    return NutritionistProfileModel.aggregate<PublicHomeNutritionist>([
      {
        $match: {
          applicationStatus: "approved",
        },
      },
      {
        $lookup: {
          from: UserModel.collection.name,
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
          "user.roles": "nutritionist",
          "user.isBlocked": { $ne: true },
          "user.deletedAt": null,
        },
      },
      {
        $lookup: {
          from: Review.collection.name,
          let: {
            nutritionistId: "$user._id",
          },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$nutritionist", "$$nutritionistId"],
                },
                isDeleted: false,
              },
            },
            {
              $group: {
                _id: null,
                rating: { $avg: "$rating" },
                totalReviews: { $sum: 1 },
              },
            },
          ],
          as: "reviewStats",
        },
      },
      {
        $lookup: {
          from: UserProgramModel.collection.name,
          let: {
            nutritionistId: "$user._id",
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
                _id: null,
                users: { $addToSet: "$userId" },
              },
            },
            {
              $project: {
                _id: 0,
                totalPeopleCoached: { $size: "$users" },
              },
            },
          ],
          as: "programStats",
        },
      },
      {
        $addFields: {
          rating: {
            $ifNull: [{ $arrayElemAt: ["$reviewStats.rating", 0] }, 0],
          },
          totalReviews: {
            $ifNull: [{ $arrayElemAt: ["$reviewStats.totalReviews", 0] }, 0],
          },
          totalPeopleCoached: {
            $ifNull: [
              { $arrayElemAt: ["$programStats.totalPeopleCoached", 0] },
              0,
            ],
          },
        },
      },
      {
        $sort: {
          rating: -1,
          totalReviews: -1,
          _id: -1,
        },
      },
      {
        $limit: HOMEPAGE_SECTION_LIMIT,
      },
      {
        $project: {
          _id: 0,
          id: { $toString: "$user._id" },
          fullName: "$user.fullName",
          username: "$user.username",
          profileImage: "$user.profileImage",
          bio: 1,
          qualifications: 1,
          specializations: 1,
          coachLevel: 1,
          rating: 1,
          totalReviews: 1,
          totalPeopleCoached: 1,
        },
      },
    ]);
  }
}
