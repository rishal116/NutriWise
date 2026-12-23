import type { Currency } from "../../../constants/common/currency.constants";
import { PlanCategory } from "../../../constants/nutritionist/plan/plan-category.constants";
import type { ProgramStatus } from "../../../constants/user/program/program-status.constants";

export interface IUserProgramDetailsResponseDTO {
  id: string;
  userPlanId: string;

  title: string;
  description?: string;
  category: PlanCategory;
  features: string[];

  purchaseDate: Date;
  purchaseAmount: number;
  currency: Currency;

  nutritionist: {
    id: string;
    fullName: string;
    username: string;
    profileImage?: string;
  };

  programStatus: ProgramStatus;
  currentDay: number;
  durationDays: number;
  completionPercentage: number;

  startDate: Date | null;
  endDate: Date | null;
}
