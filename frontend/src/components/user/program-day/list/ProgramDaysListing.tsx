"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useInfiniteQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { ArrowLeft, ClipboardList, Search } from "lucide-react";

import { userProgramDayService } from "@/services/user/user-program-day.service";
import {
  UserDayTrackingStatus,
  UserProgramDaySort,
} from "@/dtos/user/program-day/user-program-day-list-query.dto";
import { useDebounce } from "@/hooks/common/debounce.hooks";
import { ProgramDaysOverview } from "@/components/user/program-day/overview/ProgramDaysOverview";

import { PAGE_LIMIT } from "./constants";
import { ProgramDaysFilters } from "./ProgramDaysFilters";
import { ProgramDayCard } from "./ProgramDayCard";
import { DayCardSkeleton } from "./DayCardSkeleton";
import { EmptyState } from "./EmptyState";

interface ProgramDaysListingProps {
  programId: string;
}

const INITIAL_SKELETONS = [
  "initial-1",
  "initial-2",
  "initial-3",
  "initial-4",
  "initial-5",
  "initial-6",
] as const;

const NEXT_PAGE_SKELETONS = ["next-1", "next-2", "next-3"] as const;

export function ProgramDaysListing({ programId }: ProgramDaysListingProps) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<UserDayTrackingStatus | "all">("all");
  const [locked, setLocked] = useState<"all" | "true" | "false">("all");
  const [sort, setSort] = useState<UserProgramDaySort>(
    UserProgramDaySort.DAY_ASC,
  );

  const debouncedSearch = useDebounce(search, 400);

  const hasActiveFilters =
    debouncedSearch !== "" || status !== "all" || locked !== "all";

  const queryKey = useMemo(
    () => [
      "user-program-days",
      programId,
      { search: debouncedSearch, status, locked, sort },
    ],
    [programId, debouncedSearch, status, locked, sort],
  );

  const {
    data,
    isPending,
    isError,
    refetch,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
  } = useInfiniteQuery({
    queryKey,
    initialPageParam: undefined as string | undefined,
    queryFn: async ({ pageParam }) => {
      const response = await userProgramDayService.browseProgramDays(
        programId,
        {
          limit: PAGE_LIMIT,
          cursor: pageParam,
          search: debouncedSearch || undefined,
          status: status === "all" ? undefined : status,
          locked: locked === "all" ? undefined : locked === "true",
          sort,
        },
      );

      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to load program days");
      }

      return response.data;
    },
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? (lastPage.nextCursor ?? undefined) : undefined,
  });

  const days = data?.pages.flatMap((page) => page.items) ?? [];

  const totalLoadedDays = days.length;

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = sentinelRef.current;

    if (!node || !hasNextPage || isFetchingNextPage || isFetchNextPageError) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void fetchNextPage().catch(() => {
            toast.error("Failed to load more days");
          });
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, isFetchNextPageError, fetchNextPage]);

  function handleReset() {
    setSearch("");
    setStatus("all");
    setLocked("all");
  }

  function handleLoadMore() {
    void fetchNextPage().catch(() => {
      toast.error("Failed to load more days");
    });
  }

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6">
      <Link
        href={`/user/programs/${programId}`}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors duration-150 hover:text-emerald-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Program
      </Link>

      {/* Page heading */}
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <span className="h-7 w-1 rounded-full bg-emerald-600" />
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Program Days
          </h1>
        </div>

        <p className="mt-2 text-sm text-slate-500">
          Follow your daily activities, monitor your progress, and stay
          consistent with your nutrition journey.
        </p>
      </div>

      {/* Program overview */}
      <ProgramDaysOverview programId={programId} />

      {/* Days listing */}
      <section aria-labelledby="program-days-list-heading" className="mt-8">
        <div className="mb-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2
                id="program-days-list-heading"
                className="text-xl font-bold text-slate-900"
              >
                All Program Days
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Explore your daily activities and completion status.
              </p>
            </div>

            {!isPending && (
              <p className="text-xs font-medium text-slate-500">
                {totalLoadedDays} {totalLoadedDays === 1 ? "day" : "days"}{" "}
                loaded
              </p>
            )}
          </div>
        </div>

        {/* Filters */}
        <ProgramDaysFilters
          search={search}
          status={status}
          locked={locked}
          sort={sort}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onLockedChange={setLocked}
          onSortChange={setSort}
          onReset={handleReset}
        />

        <div className="mt-6">
          {isPending ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {INITIAL_SKELETONS.map((key) => (
                <DayCardSkeleton key={key} />
              ))}
            </div>
          ) : isError && !data ? (
            <EmptyState
              icon={<ClipboardList className="h-6 w-6 text-rose-700" />}
              iconBg="bg-rose-100"
              title="Couldn't load program days"
              description="Something went wrong while loading your program days."
            >
              <button
                type="button"
                onClick={() => void refetch()}
                className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
              >
                Try again
              </button>
            </EmptyState>
          ) : days.length === 0 ? (
            <EmptyState
              icon={
                hasActiveFilters ? (
                  <Search className="h-6 w-6 text-emerald-600" />
                ) : (
                  <ClipboardList className="h-6 w-6 text-emerald-600" />
                )
              }
              title={
                hasActiveFilters
                  ? "No days match your filters"
                  : "No program days found"
              }
              description={
                hasActiveFilters
                  ? "Try adjusting your search or filters."
                  : "This program doesn't contain any days yet."
              }
            />
          ) : (
            <>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {days.map((day) => (
                  <ProgramDayCard
                    key={day._id}
                    programId={programId}
                    day={day}
                  />
                ))}
              </div>

              <div ref={sentinelRef} className="h-1" aria-hidden="true" />

              {isFetchingNextPage && (
                <div className="grid gap-5 pt-5 md:grid-cols-2 lg:grid-cols-3">
                  {NEXT_PAGE_SKELETONS.map((key) => (
                    <DayCardSkeleton key={key} />
                  ))}
                </div>
              )}

              {isFetchNextPageError && (
                <div className="flex flex-col items-center gap-3 pt-6">
                  <p className="text-sm text-rose-600">
                    Couldn&apos;t load more days.
                  </p>

                  <button
                    type="button"
                    onClick={handleLoadMore}
                    disabled={isFetchingNextPage}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Retry loading
                  </button>
                </div>
              )}

              {!hasNextPage && (
                <p className="pt-8 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  You&apos;ve reached the end
                </p>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
