import type { AdminNutritionistDetailsDto } from "../../../dtos/admin/nutritionist/admin-nutritionist-details.dto";
import type { IAdminNutritionistDetailsProjection } from "../../../types/admin/nutritionist/admin-nutritionist-details.projection";

export class AdminNutritionistDetailsMapper {
  static toDto(
    nutritionist: IAdminNutritionistDetailsProjection,
  ): AdminNutritionistDetailsDto {
    return {
      id: nutritionist._id.toString(),
      userId: nutritionist.userId.toString(),
      fullName: nutritionist.fullName,
      email: nutritionist.email,
      username: nutritionist.username,
      profileImage: nutritionist.profileImage,
      gender: nutritionist.gender,
      roles: nutritionist.roles,
      activeRole: nutritionist.activeRole,
      isBlocked: nutritionist.isBlocked,
      qualifications: nutritionist.qualifications,
      experiences: nutritionist.experiences,
      certifications: nutritionist.certifications,
      specializations: nutritionist.specializations,
      languages: nutritionist.languages,
      bio: nutritionist.bio,
      resumeUrl: nutritionist.resumeUrl,
      availabilityStatus: nutritionist.availabilityStatus,
      applicationStatus: nutritionist.applicationStatus,
      rejectionReason: nutritionist.rejectionReason,
      coachLevel: nutritionist.coachLevel,
      rating: nutritionist.rating,
      totalReviews: nutritionist.totalReviews,
      totalPeopleCoached: nutritionist.totalPeopleCoached,
      totalExperienceYears: nutritionist.totalExperienceYears,
      createdAt: nutritionist.createdAt,
      updatedAt: nutritionist.updatedAt,
    };
  }
}