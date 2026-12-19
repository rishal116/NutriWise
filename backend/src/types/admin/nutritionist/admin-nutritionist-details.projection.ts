import { Types } from "mongoose";

import type { Gender, UserRole } from "../../../enums/user.enum";

import type {
  QualificationDto,
  ExperienceDto,
  CertificationDto,
} from "../../../dtos/admin/nutritionist/admin-nutritionist-details.dto";
import { Specialization } from "../../../constants/nutritionist/profile/specialization.constants";
import { Language } from "../../../constants/nutritionist/profile/language.constants";
import { AvailabilityStatus } from "../../../constants/nutritionist/profile/availability.constants";
import { ApplicationStatus } from "../../../constants/nutritionist/profile/application.constants";
import { CoachLevel } from "../../../constants/nutritionist/profile/coach-level.constants";

export interface IAdminNutritionistDetailsProjection {
  _id: Types.ObjectId;
  userId: Types.ObjectId;

  fullName: string;
  email: string;
  username: string;
  profileImage?: string;
  gender?: Gender;

  roles: UserRole[];
  activeRole: UserRole;
  isBlocked: boolean;

  qualifications: QualificationDto[];
  experiences: ExperienceDto[];
  certifications: CertificationDto[];
  specializations: Specialization[];
  languages: Language[];
  bio?: string;
  resumeUrl: string;

  availabilityStatus: AvailabilityStatus;
  applicationStatus: ApplicationStatus;
  rejectionReason?: string;
  coachLevel: CoachLevel;

  rating: number;
  totalReviews: number;
  totalPeopleCoached: number;
  totalExperienceYears: number;

  createdAt: Date;
  updatedAt: Date;
}
