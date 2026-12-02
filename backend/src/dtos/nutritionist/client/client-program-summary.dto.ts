import { ProgramStatus } from "../../../constants/user/program/program-status.constants";

export class ClientProgramSummaryDTO {
  userProgramId!: string;
  userPlanId!: string;
  nutritionistPlanId!: string;

  planTitle!: string;
  programStatus!: ProgramStatus;

  currentDay!: number;
  durationDays!: number;
  completionPercentage!: number;

  startDate!: Date;
  endDate!: Date;
}