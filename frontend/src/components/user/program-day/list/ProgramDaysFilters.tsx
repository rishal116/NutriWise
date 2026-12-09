"use client";

import {
  UserDayTrackingStatus,
  UserProgramDaySort,
} from "@/dtos/user/program-day/user-program-day-list-query.dto";

import { STATUS_LABELS, SORT_LABELS } from "./constants";

interface ProgramDaysFiltersProps {
  search: string;
  status: UserDayTrackingStatus | "all";
  locked: "all" | "true" | "false";
  sort: UserProgramDaySort;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: UserDayTrackingStatus | "all") => void;
  onLockedChange: (value: "all" | "true" | "false") => void;
  onSortChange: (value: UserProgramDaySort) => void;
  onReset: () => void;
}

const selectClassName =
  "rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 transition-colors duration-150 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20";

export function ProgramDaysFilters({
  search,
  status,
  locked,
  sort,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onLockedChange,
  onSortChange,
  onReset,
}: ProgramDaysFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-xs">
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search days or activities..."
          aria-label="Search program days or activities"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-3 pr-3 text-xs font-medium text-slate-700 transition-colors duration-150 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Filter by status"
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as UserDayTrackingStatus | "all")
          }
          className={selectClassName}
        >
          <option value="all">All statuses</option>
          {Object.values(UserDayTrackingStatus).map((value) => (
            <option key={value} value={value}>
              {STATUS_LABELS[value]}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by lock status"
          value={locked}
          onChange={(event) =>
            onLockedChange(event.target.value as "all" | "true" | "false")
          }
          className={selectClassName}
        >
          <option value="all">Locked &amp; unlocked</option>
          <option value="false">Unlocked only</option>
          <option value="true">Locked only</option>
        </select>

        <select
          aria-label="Sort program days"
          value={sort}
          onChange={(event) =>
            onSortChange(event.target.value as UserProgramDaySort)
          }
          className={selectClassName}
        >
          {Object.values(UserProgramDaySort).map((value) => (
            <option key={value} value={value}>
              {SORT_LABELS[value]}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-xl px-3 py-2 text-xs font-semibold text-slate-500 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-700"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
