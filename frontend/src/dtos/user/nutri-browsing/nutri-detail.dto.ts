import { AvailabilityStatus } from "@/constants/nutritionist/profile/availability.constants";
import { CoachLevel } from "@/constants/nutritionist/profile/coach-level.constants";
import { Language } from "@/constants/nutritionist/profile/language.constants";
import { Specialization } from "@/constants/nutritionist/profile/specialization.constants";
import {
  QualificationDto,
  ExperienceDto,
  CertificationDto,
} from "@/dtos/nutritionist/application/nutritionist-application-details.dto";

export interface NutritionistProfileSummaryDTO {
  id: string;
  username: string;
  fullName: string;
  profileImage?: string;
  email: string;
}

export interface NutritionistProfileDetailsDTO {
  qualifications: QualificationDto[];
  experiences: ExperienceDto[];
  specializations: Specialization[];
  bio: string;
  languages: Language[];
  availabilityStatus: AvailabilityStatus;
  certifications: CertificationDto[];
  totalExperienceYears: number;
  coachLevel: CoachLevel;
  rating: number;
  totalReviews: number;
  totalPeopleCoached: number;
}

export interface NutritionistDetailDTO {
  user: NutritionistProfileSummaryDTO;
  profile: NutritionistProfileDetailsDTO;
}
