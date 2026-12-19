import type { IUser } from "../../../models/user.model";
import type { INutritionistProfile } from "../../../models/nutritionistProfile.model";
import type { NutritionistCredentialsDTO } from "../../../dtos/nutritionist/profile/nutritionist-credentials.dto";

export class NutritionistCredentialsMapper {
  static toDTO(
    user: IUser,
    profile: INutritionistProfile,
  ): NutritionistCredentialsDTO {
    const currentDate = new Date();

    const totalExperienceMonths = profile.experiences.reduce(
      (total, experience) => {
        const endDate = experience.isCurrent
          ? currentDate
          : (experience.endDate ?? currentDate);

        const months =
          (endDate.getFullYear() - experience.startDate.getFullYear()) * 12 +
          (endDate.getMonth() - experience.startDate.getMonth());

        return total + Math.max(0, months);
      },
      0,
    );

    return {
      fullName: user.fullName,
      username: user.username,
      profileImage: user.profileImage ?? null,

      qualifications: profile.qualifications.map((qualification) => ({
        degree: qualification.degree,
        ...(qualification.fieldOfStudy
          ? { fieldOfStudy: qualification.fieldOfStudy }
          : {}),
        institution: qualification.institution,
        year: qualification.year,
      })),

      specializations: [...profile.specializations],

      experiences: profile.experiences.map((experience) => ({
        role: experience.role,
        organization: experience.organization,
        startDate: experience.startDate,
        endDate: experience.endDate ?? null,
        isCurrent: experience.isCurrent,
      })),

      bio: profile.bio ?? null,
      languages: [...profile.languages],

      certifications: profile.certifications.map((certification) => ({
        name: certification.name,
        issuedBy: certification.issuedBy,
        certificateUrl: certification.certificateUrl,
        issuedAt: certification.issuedAt ?? null,
        expiresAt: certification.expiresAt ?? null,
      })),

      resumeUrl: profile.resumeUrl,
      totalExperienceYears: Math.floor(totalExperienceMonths / 12),
      coachLevel: profile.coachLevel,
    };
  }
}
