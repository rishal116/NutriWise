import type { Types } from "mongoose";

import type { Currency } from "../../../constants/common/currency.constants";
import type { ProgramStatus } from "../../../constants/user/program/program-status.constants";
import { PlanCategory } from "../../../constants/nutritionist/plan/plan-category.constants";

export interface IUserProgramDetailsProjection {
  _id: Types.ObjectId;
  userPlanId: Types.ObjectId;

  title: string;
  description?: string;
  category: PlanCategory;
  features: string[];

  purchaseDate: Date;
  purchaseAmount: number;
  currency: Currency;

  nutritionist: {
    _id: Types.ObjectId;
    fullName: string;
    username: string;
    profileImage?: string;
  };

  status: ProgramStatus;
  currentDay: number;
  durationDays: number;
  completionPercentage: number;

  startDate: Date | null;
  endDate: Date | null;
}
