import type { PipelineStage } from "mongoose";
import { APPLICATION_STATUSES } from "../../../../constants/nutritionist/profile/application.constants";
import { UserRole } from "../../../../enums/user.enum";
import {
  buildNutritionistStatisticsLookups,
  buildTotalExperienceField,
} from "./nutri-browse.projection";

export function buildNutritionistDetailPipeline(
  username: string,
): PipelineStage[] {
  return [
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
        "user.username": username,
        "user.roles": UserRole.NUTRITIONIST,
        "user.isBlocked": false,
        "user.deletedAt": null,
      },
    },
    ...buildNutritionistStatisticsLookups(),
    buildTotalExperienceField(),
    {
      $project: {
        _id: 1,
        qualifications: 1,
        specializations: 1,
        experiences: 1,
        bio: 1,
        languages: 1,
        availabilityStatus: 1,
        resumeUrl: 1,
        certifications: 1,
        totalExperienceYears: 1,
        coachLevel: 1,
        rating: 1,
        totalReviews: 1,
        totalPeopleCoached: 1,
        createdAt: 1,
        user: {
          _id: "$user._id",
          username: "$user.username",
          fullName: "$user.fullName",
          profileImage: "$user.profileImage",
          email: "$user.email",
        },
      },
    },
  ];
}
