import type { UserActivityTrackingStatus } from "@/types/user/program/user-program-day.types";

export interface UpdateActivityTrackingDTO {
  status?: UserActivityTrackingStatus;
  value?: boolean | number | string | string[];
  unit?: string;
  notes?: string;
}
