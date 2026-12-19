import type { IExperience } from "../../../models/nutritionistProfile.model";

export class NutritionistProfileMapper {
  static toTotalExperienceYears(experiences: IExperience[]): number {
    const currentDate = new Date();

    const totalMonths = experiences.reduce((total, experience) => {
      const endDate = experience.isCurrent ? currentDate : experience.endDate;

      if (!endDate) {
        return total;
      }

      const months =
        (endDate.getFullYear() - experience.startDate.getFullYear()) * 12 +
        (endDate.getMonth() - experience.startDate.getMonth());

      return total + Math.max(0, months);
    }, 0);

    return Math.floor(totalMonths / 12);
  }
}
