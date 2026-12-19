import { injectable } from "inversify";

import type { IPopularChallengesRepository } from "../../../interfaces/public/home/IPopularChallengesRepository";

import { ChallengeModel } from "../../../../models/challenge.model";
import { UserChallengeModel } from "../../../../models/userChallenge.model";

import type { PublicHomeChallenge } from "../../../../types/public/home/public-home-challenge.type";

import { HOMEPAGE_SECTION_LIMIT } from "./homepage.repository.constants";

@injectable()
export class PopularChallengesRepository
  implements IPopularChallengesRepository
{
  async findPopularChallenges(): Promise<PublicHomeChallenge[]> {
    return UserChallengeModel.aggregate<PublicHomeChallenge>([
      {
        $group: {
          _id: "$challengeId",
          participantCount: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: ChallengeModel.collection.name,
          localField: "_id",
          foreignField: "_id",
          as: "challenge",
        },
      },
      { $unwind: "$challenge" },
      {
        $match: {
          "challenge.status": "published",
        },
      },
      {
        $sort: {
          participantCount: -1,
          _id: -1,
        },
      },
      { $limit: HOMEPAGE_SECTION_LIMIT },
      {
        $project: {
          _id: 0,
          id: { $toString: "$challenge._id" },
          title: "$challenge.title",
          description: "$challenge.description",
          thumbnailUrl: "$challenge.thumbnailUrl",
          category: "$challenge.category",
          difficulty: "$challenge.difficulty",
          accessType: "$challenge.accessType",
          durationDays: "$challenge.durationDays",
        },
      },
    ]);
  }
}