import type { ProgramStatus } from "../../../constants/user/program/program-status.constants";
import type { Currency } from "../../../constants/common/currency.constants";
import { PlanCategory } from "../../../constants/nutritionist/plan/plan-category.constants";

export interface NutriProgramDetailsResponseDTO {
  userProgramId: string;

  client: {
    userId: string;
    fullName: string;
    profileImage?: string;
  };

  purchase: {
    amount: number;
    currency: Currency;
    purchasedAt: Date;
    planTitle: string;
    planDescription?: string;
    category: PlanCategory;
    features: string[];
  };

  program: {
    status: ProgramStatus;
    startDate: Date | null;
    endDate: Date | null;
    durationDays: number;
    createdAt: Date;

    lifecycle: {
      pausedAt: Date | null;
      resumedAt: Date | null;
      completedAt: Date | null;
      cancelledAt: Date | null;
    };

    cancellationReason: string | null;
    cancelledBy: string | null;
  };

  progress: {
    totalDays: number;
    completedDays: number;
    currentDay: number;

    totalActivities: number;
    completedActivities: number;
    skippedActivities: number;

    completionPercentage: number;

    currentStreak: number;
    longestStreak: number;
    lastCompletedDay: number;
    lastActivityAt: Date | null;
  };
}