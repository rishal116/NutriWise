import { injectable } from "inversify";

import type { IUpcomingSessionsRepository } from "../../../interfaces/public/home/IUpcomingSessionsRepository";

import { SessionModel } from "../../../../models/session.model";
import { UserModel } from "../../../../models/user.model";
import { NutritionistProfileModel } from "../../../../models/nutritionistProfile.model";

import type { PublicHomeSession } from "../../../../types/public/home/public-home-session.type";

import { HOMEPAGE_SECTION_LIMIT } from "./homepage.repository.constants";

@injectable()
export class UpcomingSessionsRepository
  implements IUpcomingSessionsRepository
{
  async findUpcomingSessions(): Promise<PublicHomeSession[]> {
    const currentDate = new Date();

    return SessionModel.aggregate<PublicHomeSession>([
      {
        $match: {
          status: "scheduled",
          deletedAt: null,
          scheduledAt: { $gt: currentDate },
        },
      },
      {
        $lookup: {
          from: UserModel.collection.name,
          localField: "nutritionistId",
          foreignField: "_id",
          as: "nutritionist",
        },
      },
      { $unwind: "$nutritionist" },
      {
        $match: {
          "nutritionist.roles": "nutritionist",
          "nutritionist.isBlocked": { $ne: true },
          "nutritionist.deletedAt": null,
        },
      },
      {
        $lookup: {
          from: NutritionistProfileModel.collection.name,
          let: { nutritionistId: "$nutritionistId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$userId", "$$nutritionistId"],
                },
                applicationStatus: "approved",
              },
            },
            { $limit: 1 },
          ],
          as: "nutritionistProfile",
        },
      },
      {
        $match: {
          "nutritionistProfile.0": { $exists: true },
        },
      },
      {
        $sort: {
          scheduledAt: 1,
          _id: 1,
        },
      },
      { $limit: HOMEPAGE_SECTION_LIMIT },
      {
        $project: {
          _id: 0,
          id: { $toString: "$_id" },
          title: 1,
          description: 1,
          type: 1,
          thumbnailUrl: 1,
          scheduledAt: 1,
          durationInMinutes: "$duration",
          maxParticipants: 1,
          pricing: {
            type: "$pricingType",
            amount: "$pricing.amount",
            currency: "$pricing.currency",
          },
          nutritionist: {
            fullName: "$nutritionist.fullName",
            username: "$nutritionist.username",
            profileImage: "$nutritionist.profileImage",
          },
        },
      },
    ]);
  }
}