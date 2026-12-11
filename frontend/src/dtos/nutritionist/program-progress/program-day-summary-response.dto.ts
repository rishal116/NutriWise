export interface ProgramDaySummaryResponseDTO {
  dayNumber: number;
  date: string | null;
  status:
    "not_started" | "in_progress" | "completed" | "missed" | "skipped" | null;
  totalActivities: number;
  completedActivities: number;
  skippedActivities: number;
  completionPercentage: number;
  isLocked: boolean;
}
