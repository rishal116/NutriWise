import type { Types } from "mongoose";

import type { ActivityTrackingStatus } from "../../../constants/user/program/activity-tracking-status.constants";
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";
import type { DayTrackingStatus } from "../../../constants/user/program/day-tracking-status.constants";

export interface ProgramOverviewAggregationResult {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  nutritionistId: Types.ObjectId;
  userPlanId: Types.ObjectId;
  planId: Types.ObjectId;
  status: string;
  startDate: Date | null;
  endDate: Date | null;
  durationDays: number;
  progress: ProgramProgressAggregationData | null;
}

export interface ProgramProgressAggregationData {
  totalDays: number;
  completedDays: number;
  currentDay: number;
  totalActivities: number;
  completedActivities: number;
  skippedActivities: number;
  currentStreak: number;
  longestStreak: number;
  lastCompletedDay: number;
}

export interface ProgramDayTrackingAggregationData {
  date: Date;
  status: DayTrackingStatus;
  totalActivities: number;
  completedActivities: number;
  skippedActivities: number;
  isLocked: boolean;
}

export interface ProgramDayAggregationResult {
  _id: Types.ObjectId;
  dayNumber: number;
  tracking: ProgramDayTrackingAggregationData | null;
}

export interface ProgramDaysAggregationResult {
  days: ProgramDayAggregationResult[];
}

export interface ActivityTrackingAggregationData {
  status: ActivityTrackingStatus;
  value?: boolean | number | string | string[];
  unit?: string;
  skippedReason?: string;
  notes?: string;
  startedAt: Date | null;
  completedAt: Date | null;
}

export interface DayActivityAggregationItem {
  activityId: Types.ObjectId;
  title: string;
  category: ProgramActivityCategory;
  valueType: ActivityValueType;
  targetValue?: number;
  unit?: string;
  order: number;
  tracking: ActivityTrackingAggregationData | null;
}

export interface DayActivityAggregationResult {
  activities: DayActivityAggregationItem[];
}
