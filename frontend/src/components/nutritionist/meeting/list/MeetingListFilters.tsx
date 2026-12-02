import { Search } from "lucide-react";

import type {
  MeetingSortBy,
  MeetingSortOrder,
  MeetingStatus,
} from "@/enums/nutritionist/meeting/meeting.enum";

import FilterDropdown from "./FilterDropdown";
import {
  MEETING_SORT_OPTIONS,
  MEETING_SORT_ORDER_OPTIONS,
  MEETING_TABS,
} from "./MeetingListConstants";

interface MeetingListFiltersProps {
  search: string;
  status?: MeetingStatus;
  sortBy: MeetingSortBy;
  sortOrder: MeetingSortOrder;
  onSearchChange: (value: string) => void;
  onStatusChange: (value?: MeetingStatus) => void;
  onSortByChange: (value: MeetingSortBy) => void;
  onSortOrderChange: (value: MeetingSortOrder) => void;
}

export default function MeetingListFilters({
  search,
  status,
  sortBy,
  sortOrder,
  onSearchChange,
  onStatusChange,
  onSortByChange,
  onSortOrderChange,
}: MeetingListFiltersProps) {
  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="search"
          aria-label="Search meetings or users"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search meetings or users..."
          className="h-9 w-full rounded-lg border border-gray-200 pl-9 pr-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <FilterDropdown
          label="Status"
          value={status ?? "all"}
          options={MEETING_TABS}
          onChange={(value) =>
            onStatusChange(
              value === "all" ? undefined : (value as MeetingStatus),
            )
          }
        />
        <FilterDropdown
          label="Sort"
          value={sortBy}
          options={MEETING_SORT_OPTIONS}
          onChange={onSortByChange}
        />
        <FilterDropdown
          label="Order"
          value={sortOrder}
          options={MEETING_SORT_ORDER_OPTIONS}
          onChange={onSortOrderChange}
        />
      </div>
    </div>
  );
}