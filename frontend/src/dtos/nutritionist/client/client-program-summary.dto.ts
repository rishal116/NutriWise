export type ProgramStatus =
  "upcoming" | "active" | "paused" | "completed" | "cancelled";

export interface ClientProgramSummaryDTO {
  userProgramId: string;
  userPlanId: string;
  nutritionistPlanId: string;

  planTitle: string;
  programStatus: ProgramStatus;

  currentDay: number;
  durationDays: number;
  completionPercentage: number;

  startDate: string;
  endDate: string;
}
