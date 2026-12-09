export type ProgramDaysLifecycleStatus =
  | "not_started"
  | "active"
  | "grace_period"
  | "paused"
  | "recovery_required"
  | "completed"
  | "cancelled";

export type ProgramStatus =
  | "preparing"
  | "ready"
  | "upcoming"
  | "active"
  | "paused"
  | "completed"
  | "cancelled";

export interface UserProgramDaysOverviewDTO {
  programId: string;
  programStatus: ProgramStatus;
  lifecycleStatus: ProgramDaysLifecycleStatus;
  totalDays: number;
  completedDays: number;
  currentDay: number | null;
  missedDay: number | null;

  gracePeriodDays: number | null;
  remainingGraceDays: number | null;
  remainingGraceMilliseconds: number | null;
  graceDeadlineAt: string | null;

  recoveryRequired: boolean;
  messageCode: string;
}
