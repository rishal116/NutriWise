"use client";

import { useCallback, useState } from "react";
import toast from "react-hot-toast";

import { nutriClientService } from "@/services/nutritionist/nutri-client.service";
import type { MeetingClientOptionDTO } from "@/dtos/nutritionist/client/client-response.dto";

interface UseMeetingClientsReturn {
  clients: MeetingClientOptionDTO[];
  clientsLoading: boolean;
  clientsLoadingMore: boolean;
  clientsError: boolean;
  nextCursor: string | null;
  hasMore: boolean;
  loadClients: () => Promise<void>;
  loadMoreClients: () => Promise<void>;
}

export const useMeetingClients = (): UseMeetingClientsReturn => {
  const [clients, setClients] = useState<MeetingClientOptionDTO[]>([]);
  const [clientsLoading, setClientsLoading] = useState(true);
  const [clientsLoadingMore, setClientsLoadingMore] = useState(false);
  const [clientsError, setClientsError] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  const loadClients = useCallback(async () => {
    setClientsLoading(true);
    setClientsError(false);

    try {
      const result = await nutriClientService.getMeetingEligibleClients();

      setClients(result.items);
      setNextCursor(result.nextCursor);
      setHasMore(result.hasMore);
    } catch {
      setClients([]);
      setNextCursor(null);
      setHasMore(false);
      setClientsError(true);
      toast.error("Couldn't load your clients.");
    } finally {
      setClientsLoading(false);
    }
  }, []);

  const loadMoreClients = useCallback(async () => {
    if (!nextCursor || !hasMore || clientsLoadingMore) {
      return;
    }

    setClientsLoadingMore(true);

    try {
      const result =
        await nutriClientService.getMeetingEligibleClients(nextCursor);

      setClients((previous) => {
        const existingIds = new Set(previous.map((client) => client.id));

        return [
          ...previous,
          ...result.items.filter((client) => !existingIds.has(client.id)),
        ];
      });

      setNextCursor(result.nextCursor);
      setHasMore(result.hasMore);
    } catch {
      toast.error("Couldn't load more clients.");
    } finally {
      setClientsLoadingMore(false);
    }
  }, [clientsLoadingMore, hasMore, nextCursor]);

  return {
    clients,
    clientsLoading,
    clientsLoadingMore,
    clientsError,
    nextCursor,
    hasMore,
    loadClients,
    loadMoreClients,
  };
};
