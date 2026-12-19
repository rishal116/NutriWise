import type { PipelineStage } from "mongoose";
import { APPLICATION_STATUSES } from "../../../../constants/nutritionist/profile/application.constants";
import type { Specialization } from "../../../../constants/nutritionist/profile/specialization.constants";
import type { Language } from "../../../../constants/nutritionist/profile/language.constants";
import type { CoachLevel } from "../../../../constants/nutritionist/profile/coach-level.constants";
import type { AvailabilityStatus } from "../../../../constants/nutritionist/profile/availability.constants";
import type { Gender, UserRole } from "../../../../enums/user.enum";
import { UserRole as UserRoleEnum } from "../../../../enums/user.enum";
import type { NutritionistListQueryDTO } from "../../../../dtos/user/nutri-browsing/nutri-list-query.dto";

interface NutritionistProfileMatch {
  applicationStatus: string;
  specializations?: Specialization;
  languages?: {
    $in: Language[];
  };
  coachLevel?: CoachLevel;
  availabilityStatus?: AvailabilityStatus;
  rating?: {
    $gte: number;
  };
}

interface NutritionistUserMatch {
  "user.roles": UserRole;
  "user.isBlocked": boolean;
  "user.deletedAt": null;
  "user.gender"?: Gender;
  $or?: Array<Record<string, unknown>>;
}

export function buildNutritionistProfileMatch(
  query: NutritionistListQueryDTO,
): NutritionistProfileMatch {
  const match: NutritionistProfileMatch = {
    applicationStatus: APPLICATION_STATUSES[1],
  };

  if (query.specialization) {
    match.specializations = query.specialization;
  }

  if (query.languages?.length) {
    match.languages = {
      $in: query.languages,
    };
  }

  if (query.coachLevel) {
    match.coachLevel = query.coachLevel;
  }

  if (query.availableOnly) {
    match.availabilityStatus = "available";
  }

  if (query.minRating !== undefined) {
    match.rating = {
      $gte: query.minRating,
    };
  }

  return match;
}

export function buildNutritionistUserMatch(
  query: NutritionistListQueryDTO,
): NutritionistUserMatch {
  const match: NutritionistUserMatch = {
    "user.roles": UserRoleEnum.NUTRITIONIST,
    "user.isBlocked": false,
    "user.deletedAt": null,
  };

  if (query.gender) {
    match["user.gender"] = query.gender;
  }

  if (query.search) {
    const search = escapeRegex(query.search.trim());

    match.$or = [
      {
        "user.fullName": {
          $regex: search,
          $options: "i",
        },
      },
      {
        "user.username": {
          $regex: search,
          $options: "i",
        },
      },
    ];
  }

  return match;
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function buildNutritionistUserLookup(): PipelineStage[] {
  return [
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
  ];
}
