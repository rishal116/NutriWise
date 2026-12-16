import { injectable } from "inversify";

import type { ILatestResourcesRepository } from "../../../interfaces/public/home/ILatestResourcesRepository";

import { ResourceModel } from "../../../../models/resource.model";
import { UserModel } from "../../../../models/user.model";

import type { PublicHomeResource } from "../../../../types/public/home/public-home-resource.type";

import { HOMEPAGE_SECTION_LIMIT } from "./homepage.repository.constants";

@injectable()
export class LatestResourcesRepository implements ILatestResourcesRepository {
  async findLatestResources(): Promise<PublicHomeResource[]> {
    return ResourceModel.aggregate<PublicHomeResource>([
      {
        $match: {
          status: "published",
        },
      },
      {
        $lookup: {
          from: UserModel.collection.name,
          localField: "createdBy",
          foreignField: "_id",
          as: "author",
        },
      },
      { $unwind: "$author" },
      {
        $match: {
          "author.isBlocked": { $ne: true },
          "author.deletedAt": null,
        },
      },
      {
        $sort: {
          publishedAt: -1,
          _id: -1,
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
          category: 1,
          fileUrl: 1,
          publishedAt: 1,
          viewCount: 1,
          likeCount: 1,
          commentCount: 1,
          createdAt: 1,
          author: {
            fullName: "$author.fullName",
            username: "$author.username",
            profileImage: "$author.profileImage",
          },
        },
      },
    ]);
  }
}
