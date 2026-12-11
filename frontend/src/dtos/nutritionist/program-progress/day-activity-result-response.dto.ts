export interface DayActivityResultResponseDTO {
  activityId: string;
  title: string;
  category: string;
  valueType: string;
  targetValue?: number;
  targetUnit?: string;
  status: string;
  value?: boolean | number | string | string[];
  unit?: string;
  skippedReason?: string;
  notes?: string;
  startedAt: string | null;
  completedAt: string | null;
}
