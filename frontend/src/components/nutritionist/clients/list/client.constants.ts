import {
  ClientSortBy,
  ClientStatusFilter,
} from "@/dtos/nutritionist/client/client-request.dto";

export const CLIENT_PAGE_SIZE = 12;
export const CLIENT_SEARCH_DEBOUNCE_MS = 400;

export const CLIENT_STATUS_TABS = [
  { value: ClientStatusFilter.ALL, label: "All clients" },
  { value: ClientStatusFilter.UPCOMING, label: "Upcoming" },
  { value: ClientStatusFilter.ACTIVE, label: "Active" },
  { value: ClientStatusFilter.PAUSED, label: "Paused" },
  { value: ClientStatusFilter.COMPLETED, label: "Completed" },
  { value: ClientStatusFilter.CANCELLED, label: "Cancelled" },
] as const;

export const CLIENT_SORT_OPTIONS = [
  { value: ClientSortBy.LATEST, label: "Latest" },
  { value: ClientSortBy.NAME_ASC, label: "Name (A–Z)" },
  { value: ClientSortBy.NAME_DESC, label: "Name (Z–A)" },
  { value: ClientSortBy.START_DATE, label: "Start date" },
  { value: ClientSortBy.END_DATE, label: "End date" },
  { value: ClientSortBy.PROGRESS, label: "Progress" },
] as const;