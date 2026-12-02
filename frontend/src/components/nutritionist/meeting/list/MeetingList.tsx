"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { MeetingCardResponseDTO } from "@/dtos/nutritionist/meeting/meeting-card-response.dto";
import type { MeetingListQueryDTO } from "@/dtos/nutritionist/meeting/meeting-list-query.dto";
import {
  MeetingSortBy,
  MeetingSortOrder,
  type MeetingStatus,
} from "@/enums/nutritionist/meeting/meeting.enum";
import { nutriMeetingService } from "@/services/nutritionist/nutri-meeting.service";

import MeetingListContent from "./MeetingListContent";
import MeetingListFilters from "./MeetingListFilters";
import MeetingListHeader from "./MeetingListHeader";
import { MEETING_PAGE_LIMIT } from "./MeetingListConstants";
import { getErrorMessage } from "@/utils/getErrorMessage";

export default function MeetingList() {
  const [meetings, setMeetings] = useState<MeetingCardResponseDTO[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState<MeetingStatus>();
  const [sortBy, setSortBy] = useState<MeetingSortBy>(
    MeetingSortBy.SCHEDULED_AT,
  );
  const [sortOrder, setSortOrder] = useState<MeetingSortOrder>(
    MeetingSortOrder.DESC,
  );

  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [brokenImageIds, setBrokenImageIds] = useState<string[]>([]);

  const cursorRef = useRef<string | undefined>(undefined);
  const requestIdRef = useRef(0);
  const fetchingMoreRef = useRef(false);
  const hasMoreRef = useRef(false);

  const query = useMemo<MeetingListQueryDTO>(
    () => ({
      limit: MEETING_PAGE_LIMIT,
      search: debouncedSearch || undefined,
      status,
      sortBy,
      sortOrder,
    }),
    [debouncedSearch, status, sortBy, sortOrder],
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  const fetchMeetings = useCallback(
    async (reset = false) => {
      if (!reset && (fetchingMoreRef.current || !hasMoreRef.current)) {
        return;
      }

      if (reset) {
        requestIdRef.current += 1;
        cursorRef.current = undefined;
        fetchingMoreRef.current = false;
        hasMoreRef.current = false;
        setHasMore(false);
        setLoading(true);
        setLoadingMore(false);
        setError(null);
      } else {
        fetchingMoreRef.current = true;
        setLoadingMore(true);
        setError(null);
      }

      const requestId = requestIdRef.current;

      try {
        const pagination = await nutriMeetingService.getMeetings({
          ...query,
          cursor: reset ? undefined : cursorRef.current,
        });

        if (requestId !== requestIdRef.current) {
          return;
        }

        setMeetings((previous) => {
          if (reset) {
            return pagination.items;
          }

          const existingIds = new Set(previous.map((meeting) => meeting.id));

          const newMeetings = pagination.items.filter(
            (meeting) => !existingIds.has(meeting.id),
          );

          return [...previous, ...newMeetings];
        });

        cursorRef.current = pagination.nextCursor ?? undefined;
        hasMoreRef.current = pagination.hasMore;
        setHasMore(pagination.hasMore);
      } catch (error) {
        if (requestId !== requestIdRef.current) {
          return;
        }

        setError(getErrorMessage(error));
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
          setLoadingMore(false);
          fetchingMoreRef.current = false;
        }
      }
    },
    [query],
  );

  useEffect(() => {
    setMeetings([]);
    void fetchMeetings(true);
  }, [fetchMeetings]);

  const handleLoadMore = useCallback(() => {
    void fetchMeetings(false);
  }, [fetchMeetings]);

  const handleRetry = useCallback(() => {
    void fetchMeetings(true);
  }, [fetchMeetings]);

  const handleImageError = useCallback((meetingId: string) => {
    setBrokenImageIds((previous) =>
      previous.includes(meetingId) ? previous : [...previous, meetingId],
    );
  }, []);

  const hasFilters = Boolean(search.trim() || status);

  return (
    <div className="space-y-6">
      <MeetingListHeader />

      <MeetingListFilters
        search={search}
        status={status}
        sortBy={sortBy}
        sortOrder={sortOrder}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onSortByChange={setSortBy}
        onSortOrderChange={setSortOrder}
      />

      <MeetingListContent
        meetings={meetings}
        loading={loading}
        loadingMore={loadingMore}
        error={error}
        hasMore={hasMore}
        hasFilters={hasFilters}
        brokenImageIds={brokenImageIds}
        onImageError={handleImageError}
        onRetry={handleRetry}
        onLoadMore={handleLoadMore}
      />
    </div>
  );
}
