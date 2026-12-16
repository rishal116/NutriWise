import type { AdminNutritionistListItemDto } from "../../../dtos/admin/nutritionist/admin-nutritionist-list-item.dto";
import type { IAdminNutritionistListProjection } from "../../../types/admin/nutritionist/admin-nutri-list.projection";

export class AdminNutritionistListMapper {
  static toDto(
    nutritionist: IAdminNutritionistListProjection,
  ): AdminNutritionistListItemDto {
    return {
      id: nutritionist._id.toString(),
      userId: nutritionist.userId.toString(),
      fullName: nutritionist.fullName,
      email: nutritionist.email,
      username: nutritionist.username,
      profileImage: nutritionist.profileImage,
      coachLevel: nutritionist.coachLevel,
      isBlocked: nutritionist.isBlocked,
      createdAt:nutritionist.createdAt,
    };
  }

  static toDtos(
    nutritionists: IAdminNutritionistListProjection[],
  ): AdminNutritionistListItemDto[] {
    return nutritionists.map((nutritionist) => this.toDto(nutritionist));
  }
}
