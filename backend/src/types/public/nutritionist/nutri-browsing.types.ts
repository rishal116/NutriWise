import { Types } from "mongoose";

import {
  ICertification,
  IExperience,
  IQualification,
} from "../../../models/nutritionistProfile.model";
import { Specialization } from "../../../constants/nutritionist/profile/specialization.constants";
import { Language } from "../../../constants/nutritionist/profile/language.constants";
import { AvailabilityStatus } from "../../../constants/nutritionist/profile/availability.constants";
import { CoachLevel } from "../../../constants/nutritionist/profile/coach-level.constants";

export interface NutritionistDetailUser {
  _id: Types.ObjectId;
  username: string;
  fullName: string;
  profileImage?: string;
  email: string;
}

export interface NutritionistDetailProfile {
  _id: Types.ObjectId;
  qualifications: IQualification[];
  specializations: Specialization[];
  experiences: IExperience[];
  bio?: string;
  languages: Language[];
  availabilityStatus: AvailabilityStatus;
  resumeUrl: string;
  certifications: ICertification[];
  totalExperienceYears: number;
  coachLevel: CoachLevel;
  rating: number;
  totalReviews: number;
  totalPeopleCoached: number;
  createdAt: Date;
}

export interface NutritionistDetailResult {
  user: NutritionistDetailUser;
  profile: NutritionistDetailProfile;
}

export interface NutritionistBrowseStatsResult {
  totalNutritionists: number;
  averageRating: number;
  totalReviews: number;
  totalPeopleCoached: number;
}
