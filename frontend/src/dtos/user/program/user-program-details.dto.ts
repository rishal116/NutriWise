import { Currency } from "@/constants/common/currency.constants";
import { PlanCategory } from "@/constants/nutritionist/plan/plan.constants";
import type { ProgramStatus } from "@/constants/user/program/program-status.constants";

export interface UserProgramDetailsResponseDTO {
  id: string;
  userPlanId: string;

  title: string;
  description?: string;
  category: PlanCategory;
  features: string[];

  purchaseDate: string;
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

  startDate: string | null;
  endDate: string | null;
}
