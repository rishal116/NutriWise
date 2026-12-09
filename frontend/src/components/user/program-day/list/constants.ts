import {
  UserDayTrackingStatus,
  UserProgramDaySort,
} from "@/dtos/user/program-day/user-program-day-list-query.dto";

export const PAGE_LIMIT = 12;

export const STATUS_STYLES: Record<UserDayTrackingStatus, string> = {
  [UserDayTrackingStatus.NOT_STARTED]:
    "bg-slate-100 text-slate-700 border-slate-200",
  [UserDayTrackingStatus.IN_PROGRESS]:
    "bg-amber-50 text-amber-700 border-amber-200",
  [UserDayTrackingStatus.COMPLETED]:
    "bg-emerald-50 text-emerald-700 border-emerald-200",
  [UserDayTrackingStatus.MISSED]: "bg-rose-50 text-rose-700 border-rose-200",
  [UserDayTrackingStatus.SKIPPED]:
    "bg-slate-100 text-slate-500 border-slate-200",
};

export const STATUS_LABELS: Record<UserDayTrackingStatus, string> = {
  [UserDayTrackingStatus.NOT_STARTED]: "Not started",
  [UserDayTrackingStatus.IN_PROGRESS]: "In progress",
  [UserDayTrackingStatus.COMPLETED]: "Completed",
  [UserDayTrackingStatus.MISSED]: "Missed",
  [UserDayTrackingStatus.SKIPPED]: "Skipped",
};

export const SORT_LABELS: Record<UserProgramDaySort, string> = {
  [UserProgramDaySort.DAY_ASC]: "Day (ascending)",
  [UserProgramDaySort.DAY_DESC]: "Day (descending)",
  [UserProgramDaySort.NEWEST]: "Newest first",
  [UserProgramDaySort.OLDEST]: "Oldest first",
};
