import type {
  DayActivityAggregationItem,
  ProgramDayAggregationResult,
  ProgramOverviewAggregationResult,
} from "../../../types/nutritionist/program-progress/program-progress.repository.types";

import type { ProgramProgressResponseDTO } from "../../../dtos/nutritionist/program-progress/program-progress-response.dto";
import type { ProgramDaySummaryResponseDTO } from "../../../dtos/nutritionist/program-progress/program-day-summary-response.dto";
import type { DayActivityResultResponseDTO } from "../../../dtos/nutritionist/program-progress/day-activity-result-response.dto";

export class ProgramProgressMapper {
  static toOverviewResponse(
    overview: ProgramOverviewAggregationResult,
  ): ProgramProgressResponseDTO {
    const progress = overview.progress;

    const totalActivities = progress?.totalActivities ?? 0;
    const completedActivities = progress?.completedActivities ?? 0;

    return {
      userProgramId: overview._id.toString(),
      clientId: overview.userId.toString(),
      nutritionistId: overview.nutritionistId.toString(),
      userPlanId: overview.userPlanId.toString(),
      planId: overview.planId.toString(),
      status: overview.status,
      startDate: overview.startDate,
      endDate: overview.endDate,
      durationDays: overview.durationDays,
      currentDay: progress?.currentDay ?? 0,
      completedDays: progress?.completedDays ?? 0,
      totalDays: progress?.totalDays ?? 0,
      totalActivities,
      completedActivities,
      skippedActivities: progress?.skippedActivities ?? 0,
      completionPercentage:
        totalActivities > 0
          ? Math.round((completedActivities / totalActivities) * 100)
          : 0,
      currentStreak: progress?.currentStreak ?? 0,
      longestStreak: progress?.longestStreak ?? 0,
      lastCompletedDay: progress?.lastCompletedDay ?? 0,
    };
  }

  static toDaySummaryResponse(
    day: ProgramDayAggregationResult,
  ): ProgramDaySummaryResponseDTO {
    const tracking = day.tracking;

    const totalActivities = tracking?.totalActivities ?? 0;
    const completedActivities = tracking?.completedActivities ?? 0;

    return {
      dayNumber: day.dayNumber,
      date: tracking?.date ?? null,
      status: tracking?.status ?? null,
      totalActivities,
      completedActivities,
      skippedActivities: tracking?.skippedActivities ?? 0,
      completionPercentage:
        totalActivities > 0
          ? Math.round((completedActivities / totalActivities) * 100)
          : 0,
      isLocked: tracking?.isLocked ?? true,
    };
  }

  static toDayActivityResultResponse(
    activity: DayActivityAggregationItem,
  ): DayActivityResultResponseDTO {
    const tracking = activity.tracking;

    return {
      activityId: activity.activityId.toString(),
      title: activity.title,
      category: activity.category,
      valueType: activity.valueType,
      targetValue: activity.targetValue,
      targetUnit: activity.unit,
      status: tracking?.status ?? "not_started",
      value: tracking?.value,
      unit: tracking?.unit,
      skippedReason: tracking?.skippedReason,
      notes: tracking?.notes,
      startedAt: tracking?.startedAt ?? null,
      completedAt: tracking?.completedAt ?? null,
    };
  }
}
