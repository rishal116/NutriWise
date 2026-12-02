"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RefreshCw } from "lucide-react";

import MeetingFilters from "./MeetingFilters";
import MeetingGrid from "./MeetingGrid";
import MeetingEmptyState from "./MeetingEmptyState";
import MeetingErrorState from "./MeetingErrorState";
import MeetingLoadingGrid from "./MeetingLoadingGrid";

import { useUserMeetings } from "./useUserMeetings";

export default function UserMeetings() {
  const {
    meetings,
    initialLoading,
    loadingMore,
    error,
    hasMore,
    searchInput,
    setSearchInput,
    status,
    setStatus,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    fetchMeetings,
    loadMore,
  } = useUserMeetings();

  const [brokenImageIds, setBrokenImageIds] = useState<Set<string>>(
    () => new Set(),
  );

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = sentinelRef.current;

    if (!node || initialLoading || error || !hasMore) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [error, hasMore, initialLoading, loadMore, meetings.length]);

  const markImageBroken = useCallback((id: string) => {
    setBrokenImageIds((previous) => {
      const next = new Set(previous);
      next.add(id);
      return next;
    });
  }, []);

  const isEmpty =
    !initialLoading && !error && meetings.length === 0;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10">
        <header className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Meetings
          </h1>

          <p className="mt-1 text-sm font-medium text-slate-500">
            Track and join your nutrition consultations
          </p>
        </header>

        <MeetingFilters
          searchInput={searchInput}
          onSearchChange={setSearchInput}
          status={status}
          onStatusChange={setStatus}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />

        {initialLoading ? (
          <MeetingLoadingGrid />
        ) : error ? (
          <MeetingErrorState
            message={error}
            onRetry={() => void fetchMeetings(true)}
          />
        ) : isEmpty ? (
          <MeetingEmptyState />
        ) : (
          <>
            <MeetingGrid
              meetings={meetings}
              brokenImageIds={brokenImageIds}
              onImageError={markImageBroken}
            />

            <div ref={sentinelRef} className="h-1" />

            {loadingMore && (
              <div
                className="flex justify-center py-8"
                aria-label="Loading more meetings"
                aria-busy="true"
              >
                <RefreshCw
                  className="animate-spin text-emerald-600"
                  size={22}
                />
              </div>
            )}

            {!hasMore && meetings.length > 0 && (
              <p className="py-8 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
                You&apos;ve reached the end
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}