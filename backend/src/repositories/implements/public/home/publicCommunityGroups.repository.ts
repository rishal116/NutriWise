import { injectable } from "inversify";

import type { IPublicCommunityGroupsRepository } from "../../../interfaces/public/home/IPublicCommunityGroupsRepository";

import { ConversationModel } from "../../../../models/conversation.model";
import { ConversationMemberModel } from "../../../../models/conversationMember.model";

import type { PublicHomeCommunityGroup } from "../../../../types/public/home/public-home-community-group.type";

import { HOMEPAGE_SECTION_LIMIT } from "./homepage.repository.constants";

@injectable()
export class PublicCommunityGroupsRepository
  implements IPublicCommunityGroupsRepository
{
  async findPublicCommunityGroups(): Promise<PublicHomeCommunityGroup[]> {
    return ConversationModel.aggregate<PublicHomeCommunityGroup>([
      {
        $match: {
          chatType: "group",
          visibility: "public",
          purpose: "group_coaching",
          status: "active",
        },
      },
      {
        $lookup: {
          from: ConversationMemberModel.collection.name,
          let: { conversationId: "$_id" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $eq: ["$conversationId", "$$conversationId"],
                },
                status: "active",
              },
            },
            { $count: "count" },
          ],
          as: "memberCountResult",
        },
      },
      {
        $addFields: {
          memberCount: {
            $ifNull: [{ $arrayElemAt: ["$memberCountResult.count", 0] }, 0],
          },
        },
      },
      {
        $sort: {
          memberCount: -1,
          createdAt: -1,
        },
      },
      { $limit: HOMEPAGE_SECTION_LIMIT },
      {
        $project: {
          _id: 0,
          id: { $toString: "$_id" },
          title: 1,
          description: 1,
          groupAvatar: 1,
          memberCount: 1,
          createdAt: 1,
        },
      },
    ]);
  }
}