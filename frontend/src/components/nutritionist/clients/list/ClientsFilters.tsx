import { Search, SlidersHorizontal } from "lucide-react";

import {
  ClientSortBy,
  ClientStatusFilter,
} from "@/dtos/nutritionist/client/client-request.dto";

import {
  CLIENT_SORT_OPTIONS,
  CLIENT_STATUS_TABS,
} from "./client.constants";

interface ClientsFiltersProps {
  search: string;
  status: ClientStatusFilter;
  sortBy: ClientSortBy;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: ClientStatusFilter) => void;
  onSortChange: (value: ClientSortBy) => void;
}

export default function ClientsFilters({
  search,
  status,
  sortBy,
  onSearchChange,
  onStatusChange,
  onSortChange,
}: ClientsFiltersProps) {
  return (
    <section
      aria-label="Client search and filters"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search clients by name"
            aria-label="Search clients by name"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-700 outline-none transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/10"
          />
        </div>

        <div className="relative sm:w-52">
          <SlidersHorizontal
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />

          <select
            value={sortBy}
            onChange={(event) =>
              onSortChange(event.target.value as ClientSortBy)
            }
            aria-label="Sort clients"
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-3 text-sm font-medium text-slate-700 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
          >
            {CLIENT_SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        className="flex items-center gap-2 overflow-x-auto pb-1"
        aria-label="Filter clients by program status"
      >
        {CLIENT_STATUS_TABS.map((tab) => {
          const selected = status === tab.value;

          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onStatusChange(tab.value)}
              className={`shrink-0 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                selected
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}