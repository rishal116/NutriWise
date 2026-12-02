"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { userMeetingService } from "@/services/user/userMeeting.service";
import { useDebounce } from "@/hooks/common/debounce.hooks";
import {
  MeetingStatus,
  MeetingSortBy,
  MeetingSortOrder,
} from "@/enums/user/meeting/user-meeting.enum";
import type { UserMeetingListQueryDTO } from "@/dtos/user/meeting/user-meeting-list-query.dto";
import type { UserMeetingListResponseDTO } from "@/dtos/user/meeting/user-meeting-list-response.dto";

import { PAGE_LIMIT } from "./meeting-list.utils";

export function useUserMeetings() {
  const [meetings, setMeetings] = useState<UserMeetingListResponseDTO[]>([]);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);

  const [status, setStatus] = useState<MeetingStatus | "all">("all");
  const [sortBy, setSortBy] = useState<MeetingSortBy>(
    MeetingSortBy.SCHEDULED_AT,
  );
  const [sortOrder, setSortOrder] = useState<MeetingSortOrder>(
    MeetingSortOrder.ASC,
  );

  const cursorRef = useRef<string | null>(null);
  const requestIdRef = useRef(0);
  const loadingMoreRef = useRef(false);

  const fetchMeetings = useCallback(
    async (reset: boolean) => {
      if (!reset && loadingMoreRef.current) {
        return;
      }

      const requestId = reset
        ? ++requestIdRef.current
        : requestIdRef.current;

      if (reset) {
        loadingMoreRef.current = false;
        cursorRef.current = null;

        setInitialLoading(true);
        setLoadingMore(false);
        setError(null);
        setHasMore(true);
      } else {
        loadingMoreRef.current = true;
        setLoadingMore(true);
      }

      const query: UserMeetingListQueryDTO = {
        limit: PAGE_LIMIT,
        sortBy,
        sortOrder,
      };

      if (cursorRef.current) {
        query.cursor = cursorRef.current;
      }

      if (debouncedSearch.trim()) {
        query.search = debouncedSearch.trim();
      }

      if (status !== "all") {
        query.status = status;
      }

      try {
        const response = await userMeetingService.getMeetings(query);

        if (requestId !== requestIdRef.current) {
          return;
        }

        const pagination = response.data;

        if (!pagination) {
          throw new Error("Meetings data is missing from the API response.");
        }

        const { items, nextCursor, hasMore: nextHasMore } = pagination;

        setMeetings((previous) =>
          reset ? items : [...previous, ...items],
        );

        cursorRef.current = nextCursor;
        setHasMore(nextHasMore);
      } catch {
        if (requestId !== requestIdRef.current) {
          return;
        }

        setError("Couldn't load your sessions. Please try again.");

        if (reset) {
          setMeetings([]);
        }
      } finally {
        if (requestId === requestIdRef.current) {
          loadingMoreRef.current = false;
          setInitialLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [debouncedSearch, sortBy, sortOrder, status],
  );

  useEffect(() => {
    void fetchMeetings(true);

    return () => {
      requestIdRef.current += 1;
    };
  }, [fetchMeetings]);

  const loadMore = useCallback(() => {
    if (!hasMore || loadingMoreRef.current || initialLoading) {
      return;
    }

    void fetchMeetings(false);
  }, [fetchMeetings, hasMore, initialLoading]);

  return {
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
  };
}