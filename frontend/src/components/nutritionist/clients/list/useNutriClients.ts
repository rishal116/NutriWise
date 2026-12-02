"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import {
  ClientSortBy,
  ClientStatusFilter,
  type GetClientsQueryDTO,
} from "@/dtos/nutritionist/client/client-request.dto";
import type { ClientListItemDTO } from "@/dtos/nutritionist/client/client-response.dto";
import { nutriClientService } from "@/services/nutritionist/nutri-client.service";

import {
  CLIENT_PAGE_SIZE,
  CLIENT_SEARCH_DEBOUNCE_MS,
} from "./client.constants";

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debouncedValue;
}

export function useNutriClients() {
  const [clients, setClients] = useState<ClientListItemDTO[]>([]);
  const [status, setStatus] = useState<ClientStatusFilter>(
    ClientStatusFilter.ALL,
  );
  const [sortBy, setSortBy] = useState<ClientSortBy>(ClientSortBy.LATEST);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const debouncedSearch = useDebouncedValue(
    search,
    CLIENT_SEARCH_DEBOUNCE_MS,
  );

  const cursorRef = useRef<string | null>(null);
  const hasMoreRef = useRef(false);
  const fetchingMoreRef = useRef(false);
  const generationRef = useRef(0);

  const buildQuery = useCallback(
    (cursor: string | null): GetClientsQueryDTO => ({
      limit: CLIENT_PAGE_SIZE,
      cursor: cursor ?? undefined,
      search: debouncedSearch.trim() || undefined,
      status,
      sortBy,
    }),
    [debouncedSearch, status, sortBy],
  );

  const loadFirstPage = useCallback(async () => {
    const generation = ++generationRef.current;

    fetchingMoreRef.current = false;
    cursorRef.current = null;
    hasMoreRef.current = false;

    setLoading(true);
    setLoadingMore(false);
    setHasMore(false);
    setLoadError(false);
    setClients([]);

    try {
      const response = await nutriClientService.getClients(buildQuery(null));

      if (generation !== generationRef.current) return;

      setClients(response.items);
      cursorRef.current = response.nextCursor;
      hasMoreRef.current = response.hasMore;
      setHasMore(response.hasMore);
    } catch {
      if (generation !== generationRef.current) return;

      setLoadError(true);
      toast.error("Couldn't load clients. Please try again.");
    } finally {
      if (generation === generationRef.current) {
        setLoading(false);
      }
    }
  }, [buildQuery]);

  useEffect(() => {
    void loadFirstPage();

    return () => {
      generationRef.current += 1;
    };
  }, [loadFirstPage]);

  const fetchMore = useCallback(async () => {
    if (
      loading ||
      loadError ||
      fetchingMoreRef.current ||
      !hasMoreRef.current ||
      !cursorRef.current
    ) {
      return;
    }

    const generation = generationRef.current;
    const cursor = cursorRef.current;

    fetchingMoreRef.current = true;
    setLoadingMore(true);

    try {
      const response = await nutriClientService.getClients(buildQuery(cursor));

      if (generation !== generationRef.current) return;

      setClients((current) => {
        const existingIds = new Set(
          current.map((client) => client.clientId),
        );

        const newClients = response.items.filter(
          (client) => !existingIds.has(client.clientId),
        );

        return [...current, ...newClients];
      });

      cursorRef.current = response.nextCursor;
      hasMoreRef.current = response.hasMore;
      setHasMore(response.hasMore);
    } catch {
      if (generation === generationRef.current) {
        toast.error("Couldn't load more clients. Please try again.");
      }
    } finally {
      if (generation === generationRef.current) {
        fetchingMoreRef.current = false;
        setLoadingMore(false);
      }
    }
  }, [buildQuery, loading, loadError]);

  const clearFilters = useCallback(() => {
    setSearch("");
    setStatus(ClientStatusFilter.ALL);
    setSortBy(ClientSortBy.LATEST);
  }, []);

  const hasFilters =
    search.trim().length > 0 || status !== ClientStatusFilter.ALL;

  return {
    clients,
    status,
    sortBy,
    search,
    loading,
    loadingMore,
    hasMore,
    loadError,
    hasFilters,
    setStatus,
    setSortBy,
    setSearch,
    loadFirstPage,
    fetchMore,
    clearFilters,
  };
}