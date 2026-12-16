export const PLAN_DAY_STATUSES = ["draft", "approved"] as const;

export type PlanDayStatus = (typeof PLAN_DAY_STATUSES)[number];