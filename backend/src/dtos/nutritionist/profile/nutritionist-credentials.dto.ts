import type { Specialization } from "../../../constants/nutritionist/profile/specialization.constants";
import type { Language } from "../../../constants/nutritionist/profile/language.constants";
import type { CoachLevel } from "../../../constants/nutritionist/profile/coach-level.constants";

export interface NutritionistCredentialsDTO {
  fullName: string;
  username: string;
  profileImage: string | null;

  qualifications: {
    degree: string;
    fieldOfStudy?: string;
    institution: string;
    year: number;
  }[];

  specializations: Specialization[];

  experiences: {
    role: string;
    organization: string;
    startDate: Date;
    endDate: Date | null;
    isCurrent: boolean;
  }[];

  bio: string | null;
  languages: Language[];

  certifications: {
    name: string;
    issuedBy: string;
    certificateUrl: string;
    issuedAt: Date | null;
    expiresAt: Date | null;
  }[];

  resumeUrl: string;
  totalExperienceYears: number;
  coachLevel: CoachLevel;
}
