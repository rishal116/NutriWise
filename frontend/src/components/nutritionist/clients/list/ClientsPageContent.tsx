"use client";

import { useRouter } from "next/navigation";

import ClientGridSkeleton from "./ClientGridSkeleton";
import ClientsErrorState from "./ClientsErrorState";
import ClientsFilters from "./ClientsFilters";
import ClientsHeader from "./ClientsHeader";
import ClientsList from "./ClientsList";
import ClientsLoadMore from "./ClientsLoadMore";

import { useNutriClients } from "./useNutriClients";

export default function ClientsPageContent() {
  const router = useRouter();

  const {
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
  } = useNutriClients();

  const openClient = (clientId: string) => {
    router.push(`/nutritionist/clients/${clientId}`);
  };

  return (
    <main className="min-h-screen bg-slate-50/80 pb-12">
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <ClientsHeader
          clientCount={clients.length}
          hasMore={hasMore}
          loading={loading}
          loadError={loadError}
        />

        <ClientsFilters
          search={search}
          status={status}
          sortBy={sortBy}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onSortChange={setSortBy}
        />

        {loading ? (
          <ClientGridSkeleton count={6} />
        ) : loadError ? (
          <ClientsErrorState onRetry={() => void loadFirstPage()} />
        ) : (
          <>
            <ClientsList
              clients={clients}
              hasFilters={hasFilters}
              onReset={clearFilters}
              onClientClick={openClient}
            />

            {clients.length > 0 && (
              <ClientsLoadMore
                hasMore={hasMore}
                loadingMore={loadingMore}
                onLoadMore={() => void fetchMore()}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}