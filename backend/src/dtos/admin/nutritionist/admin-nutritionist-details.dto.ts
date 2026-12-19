import type { ApplicationStatus } from "../../../constants/nutritionist/profile/application.constants";
import type { AvailabilityStatus } from "../../../constants/nutritionist/profile/availability.constants";
import type { CoachLevel } from "../../../constants/nutritionist/profile/coach-level.constants";
import type { Language } from "../../../constants/nutritionist/profile/language.constants";
import type { Specialization } from "../../../constants/nutritionist/profile/specialization.constants";
import type { Gender, UserRole } from "../../../enums/user.enum";

export interface QualificationDto {
  degree: string;
  fieldOfStudy?: string;
  institution: string;
  year: number;
}

export interface ExperienceDto {
  role: string;
  organization: string;
  startDate: Date;
  endDate?: Date;
  isCurrent: boolean;
}

export interface CertificationDto {
  name: string;
  issuedBy: string;
  certificateUrl: string;
  issuedAt?: Date;
  expiresAt?: Date;
}

export interface AdminNutritionistDetailsDto {
  id: string;
  userId: string;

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
