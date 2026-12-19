import type { ActivityTrackingStatus } from "../../../constants/user/program/activity-tracking-status.constants";

export interface UpdateActivityTrackingDTO {
  status?: ActivityTrackingStatus;
  value?: boolean | number | string | string[];
  unit?: string;
  notes?: string;
}
