export interface ProgramProgressResponseDTO {
  userProgramId: string;
  clientId: string;
  nutritionistId: string;
  userPlanId: string;
  planId: string;
  status: string;
  startDate: string | null;
  endDate: string | null;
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