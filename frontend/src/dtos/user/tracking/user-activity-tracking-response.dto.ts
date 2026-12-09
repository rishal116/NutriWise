import type {
  ActivityValueType,
  ProgramActivityCategory,
  UserActivityTrackingStatus,
} from "@/types/user/program/user-program-day.types";

export interface UserActivityTrackingResponseDTO {
  _id: string;
  userProgramDayId: string;
  activityId: string;

  title: string;
  category: ProgramActivityCategory;
  status: UserActivityTrackingStatus;
  valueType: ActivityValueType;

  value?: boolean | number | string | string[];
  unit?: string;
  skippedReason?: string;
  notes?: string;

  startedAt: string | null;
  completedAt: string | null;
}
