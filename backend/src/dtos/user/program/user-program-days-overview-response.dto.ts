import type { ProgramStatus } from "../../../constants/user/program/program-status.constants";

export type ProgramDaysLifecycleStatus =
  | "not_started"
  | "active"
  | "grace_period"
  | "paused"
  | "recovery_required"
  | "completed"
  | "cancelled";

export interface UserProgramDaysOverviewResponseDTO {
  programId: string;
  programStatus: ProgramStatus;
  lifecycleStatus: ProgramDaysLifecycleStatus;
  totalDays: number;
  completedDays: number;
  currentDay: number | null;
  missedDay: number | null;

  // Grace period
  gracePeriodDays: number | null;
  remainingGraceDays: number | null;
  remainingGraceMilliseconds: number | null;
  graceDeadlineAt: Date | null;

  // Recovery
  recoveryRequired: boolean;

  messageCode: string;
}
