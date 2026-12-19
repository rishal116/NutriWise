import { injectable } from "inversify";

import type { ILatestTestimonialsRepository } from "../../../interfaces/public/home/ILatestTestimonialsRepository";

import { Review } from "../../../../models/review.model";
import { UserModel } from "../../../../models/user.model";

import type { PublicHomeTestimonial } from "../../../../types/public/home/public-home-testimonial.type";

import { HOMEPAGE_SECTION_LIMIT } from "./homepage.repository.constants";

@injectable()
export class LatestTestimonialsRepository
  implements ILatestTestimonialsRepository
{
  async findLatestTestimonials(): Promise<PublicHomeTestimonial[]> {
    return Review.aggregate<PublicHomeTestimonial>([
      {
        $match: {
          isDeleted: false,
          review: { $exists: true, $ne: "" },
        },
      },
      {
        $lookup: {
          from: UserModel.collection.name,
          localField: "user",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $lookup: {
          from: UserModel.collection.name,
          localField: "nutritionist",
          foreignField: "_id",
          as: "nutritionist",
        },
      },
      { $unwind: "$nutritionist" },
      {
        $match: {
          "user.isBlocked": { $ne: true },
          "user.deletedAt": null,
          "nutritionist.isBlocked": { $ne: true },
          "nutritionist.deletedAt": null,
          "nutritionist.roles": "nutritionist",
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
          rating: 1,
          review: 1,
          createdAt: 1,
          user: {
            fullName: "$user.fullName",
            username: "$user.username",
            profileImage: "$user.profileImage",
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