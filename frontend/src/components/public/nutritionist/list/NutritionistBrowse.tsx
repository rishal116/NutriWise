
"use client";

import { useRouter } from "next/navigation";
import {
  ChevronRight,
  Filter,
  Home,
  Menu,
  Search,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";

import Sidebar from "@/components/ui/nutritionists/SideBar";
import NutritionistCard from "@/components/ui/nutritionists/NutritionistCard";
import FilterDrawer from "@/components/ui/nutritionists/FilterDrawer";

import { useNutritionistBrowsing } from "@/hooks/user/useNutritionistBrowsing";
import { SORT_OPTIONS } from "./nutritionist-list.constants";

type NutritionistBrowseProps = {
  browsing: ReturnType<typeof useNutritionistBrowsing>;
  filterDrawerOpen: boolean;
  setFilterDrawerOpen: (open: boolean) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (open: boolean) => void;
};

export default function NutritionistBrowse({
  browsing,
  filterDrawerOpen,
  setFilterDrawerOpen,
  mobileSidebarOpen,
  setMobileSidebarOpen,
}: NutritionistBrowseProps) {
  const router = useRouter();

  const {
    filters,
    setFilters,
    search,
    setSearch,
    nutritionists,
    loading,
    loadingMore,
    hasMore,
    error,
    sentinelRef,
    handleSelectSpecialization,
    clearAllFilters,
    activeFilterCount,
  } = browsing;

  const activeSpecialization = filters.specialization;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Coaches", href: "/coaching" },
    ...(activeSpecialization
      ? [
          {
            label: activeSpecialization.replace(/_/g, " "),
            href: "",
          },
        ]
      : []),
  ];

  return (
    <>
      <div
        id="coaches-grid-section"
        className="mx-auto flex max-w-7xl pt-8"
      >
        <div className="hidden shrink-0 lg:block">
          <Sidebar
            selected={activeSpecialization}
            onSelect={handleSelectSpecialization}
          />
        </div>

        {mobileSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close mobile sidebar backdrop"
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
              onClick={() => setMobileSidebarOpen(false)}
            />

            <div className="fixed inset-y-0 left-0 z-50 w-80 max-w-full overflow-y-auto bg-white shadow-2xl">
              <Sidebar
                selected={activeSpecialization}
                onSelect={(value) => {
                  handleSelectSpecialization(value);
                  setMobileSidebarOpen(false);
                }}
                onCloseMobile={() => setMobileSidebarOpen(false)}
              />
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:p-4 md:flex-row">
            <div className="flex w-full items-center gap-3 md:w-auto">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-slate-100 p-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200 lg:hidden"
              >
                <Menu size={16} />
                <span>Specializations</span>
              </button>

              <nav
                aria-label="Breadcrumb"
                className="flex max-w-full items-center gap-1.5 overflow-x-auto text-xs text-slate-500"
              >
                {breadcrumbs.map((crumb, index) => (
                  <div
                    key={crumb.label}
                    className="flex shrink-0 items-center gap-1.5"
                  >
                    {index === 0 ? (
                      <button
                        type="button"
                        onClick={() => router.push("/")}
                        className="flex items-center gap-1 font-medium transition-colors hover:text-emerald-700"
                      >
                        <Home size={13} />
                        <span>{crumb.label}</span>
                      </button>
                    ) : crumb.href ? (
                      <button
                        type="button"
                        onClick={() => router.push(crumb.href)}
                        className="font-medium transition-colors hover:text-emerald-700"
                      >
                        {crumb.label}
                      </button>
                    ) : (
                      <span className="font-semibold text-slate-900 capitalize">
                        {crumb.label}
                      </span>
                    )}

                    {index < breadcrumbs.length - 1 && (
                      <ChevronRight size={13} className="text-slate-300" />
                    )}
                  </div>
                ))}
              </nav>
            </div>

            <div className="flex w-full shrink-0 flex-wrap items-center justify-end gap-2.5 sm:flex-nowrap md:w-auto">
              <div className="relative flex-1 sm:w-56 md:w-60 lg:w-64">
                <Search
                  size={15}
                  className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
                />

                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                    className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-rose-500"
                  >
                    <X size={14} />
                  </button>
                )}

                <input
                  type="text"
                  placeholder="Search coaches..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-7 pl-8 text-xs outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <select
                aria-label="Sort options"
                value={filters.sortBy ?? ""}
                onChange={(event) =>
                  setFilters((previous) => ({
                    ...previous,
                    sortBy: event.target.value
                      ? (event.target.value as typeof filters.sortBy)
                      : undefined,
                  }))
                }
                className="shrink-0 cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 outline-none transition-all focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="">Sort: Default</option>

                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setFilterDrawerOpen(true)}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
              >
                <SlidersHorizontal size={14} />
                <span>Filters</span>

                {activeFilterCount > 0 && (
                  <span className="rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/60 p-3">
              <span className="flex items-center gap-1 text-xs font-bold text-emerald-900">
                <Filter size={12} />
                Active Filters:
              </span>

              {search && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                  Search: &quot;{search}&quot;
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="hover:text-rose-500"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              {activeSpecialization && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-medium text-white">
                  {activeSpecialization.replace(/_/g, " ")}
                  <button
                    type="button"
                    onClick={() => handleSelectSpecialization("")}
                    className="hover:text-emerald-200"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              {(filters.languages || []).map((language) => (
                <span
                  key={language}
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-xs font-medium text-emerald-900 capitalize"
                >
                  Lang: {language}
                  <button
                    type="button"
                    onClick={() =>
                      setFilters({
                        ...filters,
                        languages: (filters.languages || []).filter(
                          (item) => item !== language,
                        ),
                      })
                    }
                    className="hover:text-rose-500"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}

              {filters.minRating && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900">
                  {filters.minRating}+ Stars
                  <button
                    type="button"
                    onClick={() =>
                      setFilters({
                        ...filters,
                        minRating: undefined,
                      })
                    }
                    className="hover:text-rose-500"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              {filters.coachLevel && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-900">
                  Level: {filters.coachLevel}
                  <button
                    type="button"
                    onClick={() =>
                      setFilters({
                        ...filters,
                        coachLevel: undefined,
                      })
                    }
                    className="hover:text-rose-500"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              <button
                type="button"
                onClick={clearAllFilters}
                className="ml-auto text-xs font-bold text-rose-600 underline transition-colors hover:text-rose-700"
              >
                Clear All
              </button>
            </div>
          )}

          {error && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs font-medium text-rose-700 sm:text-sm">
              <span>{error}</span>

              <button
                type="button"
                onClick={clearAllFilters}
                className="font-semibold underline"
              >
                Reset Filters
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {loading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={`skeleton-${index}`}
                  className="flex aspect-square animate-pulse flex-col items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="mb-3 h-20 w-20 rounded-full bg-slate-200" />

                  <div className="my-auto flex w-full flex-col items-center space-y-2">
                    <div className="h-4 w-3/4 rounded-md bg-slate-200" />
                    <div className="h-3 w-1/2 rounded-md bg-slate-200" />
                    <div className="mt-2 h-4 w-2/3 rounded-md bg-slate-200" />
                  </div>

                  <div className="h-8 w-full rounded-xl bg-slate-200" />
                </div>
              ))
            ) : nutritionists.length > 0 ? (
              nutritionists.map((coach) => (
                <NutritionistCard
                  key={coach.id || coach.username}
                  item={coach}
                />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-16 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Users size={28} />
                </div>

                <h3 className="mb-1 text-base font-bold text-slate-900">
                  No coaches found
                </h3>

                <p className="mb-5 max-w-xs text-xs text-slate-500">
                  We couldn&apos;t find any nutritionists matching your search
                  or filters.
                </p>

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {!loading && hasMore && (
            <div
              ref={sentinelRef}
              className="flex items-center justify-center py-10"
            >
              {loadingMore && (
                <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-xs">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
                  <span>Loading more coaches...</span>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <FilterDrawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        filters={filters}
        onFilterChange={setFilters}
        onClearFilters={clearAllFilters}
        activeCount={activeFilterCount}
      />
    </>
  );
}
