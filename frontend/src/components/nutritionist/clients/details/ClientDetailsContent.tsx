
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { ClientDetailsResponseDTO } from "@/dtos/nutritionist/client/client-response.dto";
import { nutriClientService } from "@/services/nutritionist/nutri-client.service";

import ClientContactCard from "./ClientContactCard";
import ClientDetailsEmptyState from "./ClientDetailsEmptyState";
import ClientDetailsHeader from "./ClientDetailsHeader";
import ClientDetailsSkeleton from "./ClientDetailsSkeleton";
import ClientProgramsSection from "./ClientProgramsSection";

interface ClientDetailsContentProps {
  clientId: string;
}

export default function ClientDetailsContent({
  clientId,
}: ClientDetailsContentProps) {
  const router = useRouter();

  const [client, setClient] = useState<ClientDetailsResponseDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const goBack = useCallback(() => {
    router.push("/nutritionist/clients");
  }, [router]);

  useEffect(() => {
    let cancelled = false;

    async function loadClient() {
      if (!clientId) {
        setClient(null);
        setLoadError(true);
        setLoading(false);
        return;
      }

      setLoading(true);
      setLoadError(false);
      setClient(null);

      try {
        const response = await nutriClientService.getClientDetails(clientId);

        if (cancelled) return;

        setClient(response);
      } catch {
        if (cancelled) return;

        setLoadError(true);
        toast.error("Couldn't load this client's details.");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadClient();

    return () => {
      cancelled = true;
    };
  }, [clientId, retryCount]);

  const handleRetry = useCallback(() => {
    setRetryCount((current) => current + 1);
  }, []);

  return (
    <main className="min-h-screen bg-slate-50/80 pb-12">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {loading ? (
          <ClientDetailsSkeleton />
        ) : loadError || !client ? (
          <ClientDetailsEmptyState
            error={loadError}
            onBack={goBack}
            onRetry={handleRetry}
          />
        ) : (
          <>
            <ClientDetailsHeader client={client} onBack={goBack} />

            <ClientContactCard client={client} />

            <ClientProgramsSection
              clientId={client.clientId}
              programs={client.programs}
            />
          </>
        )}
      </div>
    </main>
  );
}
