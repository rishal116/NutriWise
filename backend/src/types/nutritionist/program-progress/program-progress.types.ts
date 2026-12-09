import type { ActivityTrackingStatus } from "../../../constants/user/program/activity-tracking-status.constants";
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";
import type { CursorPaginationResult } from "../../common/cursor-pagination.types";

export interface ProgramProgressOverview {
  userProgramId: string;
  clientId: string;
  nutritionistId: string;
  userPlanId: string;
  planId: string;
  status: string;
  startDate: Date | null;
  endDate: Date | null;
  durationDays: number;
  currentDay: number;
  completedDays: number;
  totalDays: number;
  totalActivities: number;
  completedActivities: number;
  skippedActivities: number;
  completionPercentage: number;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDay: number;
}

export interface ProgramDaySummary {
  dayNumber: number;
  date: Date | null;
  status:
    | "not_started"
    | "in_progress"
    | "completed"
    | "missed"
    | "skipped"
    | null;
  totalActivities: number;
  completedActivities: number;
  skippedActivities: number;
  completionPercentage: number;
  isLocked: boolean;
}

export interface DayActivityResult {
  activityId: string;
  title: string;
  category: ProgramActivityCategory;
  valueType: ActivityValueType;
  targetValue?: number;
  targetUnit?: string;
  status: ActivityTrackingStatus;
  value?: boolean | number | string | string[];
  unit?: string;
  skippedReason?: string;
  notes?: string;
  startedAt: Date | null;
  completedAt: Date | null;
}

export type ProgramDaysResponse = CursorPaginationResult<ProgramDaySummary>;
