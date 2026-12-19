import type { Types } from "mongoose";
import type { NutritionistCardDTO } from "../../../../dtos/user/nutri-browsing/nutri-card.dto";

export interface NutritionistCardWithCursor extends NutritionistCardDTO {
  cursorId: Types.ObjectId;
  cursorValue: number | Date;
}

export interface NutritionistAggregationStatistics {
  rating: number;
  totalReviews: number;
  totalPeopleCoached: number;
}

export interface NutritionistBrowseStatistics {
  totalNutritionists: number;
  averageRating: number;
  totalReviews: number;
  totalPeopleCoached: number;
}

export interface NutritionistDetailAggregationResult {
  _id: Types.ObjectId;
  qualifications: unknown[];
  specializations: string[];
  experiences: unknown[];
  bio?: string;
  languages: string[];
  availabilityStatus: string;
  resumeUrl: string;
  certifications: unknown[];
  totalExperienceYears: number;
  coachLevel: string;
  rating: number;
  totalReviews: number;
  totalPeopleCoached: number;
  createdAt: Date;
  user: {
    _id: Types.ObjectId;
    username: string;
    fullName: string;
    profileImage?: string;
    email?: string;
  };
}
