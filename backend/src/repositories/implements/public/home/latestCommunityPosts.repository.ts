import { injectable } from "inversify";

import type { ILatestCommunityPostsRepository } from "../../../interfaces/public/home/ILatestCommunityPostsRepository";

import { PostModel } from "../../../../models/post.model";
import { UserModel } from "../../../../models/user.model";

import type { PublicHomePost } from "../../../../types/public/home/public-home-post.type";

import { HOMEPAGE_SECTION_LIMIT } from "./homepage.repository.constants";

@injectable()
export class LatestCommunityPostsRepository implements ILatestCommunityPostsRepository {
  async findLatestCommunityPosts(): Promise<PublicHomePost[]> {
    return PostModel.aggregate<PublicHomePost>([
      {
        $lookup: {
          from: UserModel.collection.name,
          localField: "authorId",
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
          createdAt: -1,
          _id: -1,
        },
      },
      { $limit: HOMEPAGE_SECTION_LIMIT },
      {
        $project: {
          _id: 0,
          id: { $toString: "$_id" },
          content: 1,
          media: 1,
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
