import type { Language } from "../../../constants/nutritionist/profile/language.constants";
import type { Specialization } from "../../../constants/nutritionist/profile/specialization.constants";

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

export interface NutritionistApplicationDetailsDto {
  qualifications: QualificationDto[];
  specializations: Specialization[];
  experiences: ExperienceDto[];
  bio?: string;
  languages: Language[];
  resumeUrl: string;
  certifications: CertificationDto[];
}
