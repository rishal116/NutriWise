"use client";

import { ArrowUpDown, Search } from "lucide-react";

import {
  MeetingStatus,
  MeetingSortBy,
  MeetingSortOrder,
} from "@/enums/user/meeting/user-meeting.enum";

import {
  SORT_OPTIONS,
  STATUS_OPTIONS,
} from "./meeting-list.utils";

interface MeetingFiltersProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  status: MeetingStatus | "all";
  onStatusChange: (value: MeetingStatus | "all") => void;
  sortBy: MeetingSortBy;
  onSortByChange: (value: MeetingSortBy) => void;
  sortOrder: MeetingSortOrder;
  onSortOrderChange: (value: MeetingSortOrder) => void;
}

export default function MeetingFilters({
  searchInput,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
}: MeetingFiltersProps) {
  const activeFilterCount = status !== "all" ? 1 : 0;

  return (
    <section
      aria-label="Meeting filters"
      className="mb-8 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={searchInput}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search by title or nutritionist name"
            aria-label="Search meetings"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm font-medium outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div className="hidden h-8 w-px bg-slate-200 lg:block" />

        {activeFilterCount > 0 && (
          <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            {activeFilterCount} active filter
          </span>
        )}

        <div className="flex flex-wrap gap-3">
          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as MeetingStatus | "all")
            }
            aria-label="Filter by status"
            className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(event) =>
              onSortByChange(event.target.value as MeetingSortBy)
            }
            aria-label="Sort meetings by"
            className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() =>
              onSortOrderChange(
                sortOrder === MeetingSortOrder.ASC
                  ? MeetingSortOrder.DESC
                  : MeetingSortOrder.ASC,
              )
            }
            aria-label={`Sort ${
              sortOrder === MeetingSortOrder.ASC ? "ascending" : "descending"
            }`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-slate-700 transition-all hover:border-emerald-500 hover:bg-white"
          >
            <ArrowUpDown
              size={13}
              aria-hidden="true"
              className={
                sortOrder === MeetingSortOrder.DESC ? "rotate-180" : undefined
              }
            />

            {sortOrder === MeetingSortOrder.ASC ? "Ascending" : "Descending"}
          </button>
        </div>
      </div>
    </section>
  );
}