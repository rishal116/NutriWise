import type { ClientListItemDTO } from "@/dtos/nutritionist/client/client-response.dto";

import ClientCard from "./ClientCard";
import ClientEmptyState from "./ClientEmptyState";

interface ClientsListProps {
  clients: ClientListItemDTO[];
  hasFilters: boolean;
  onReset: () => void;
  onClientClick: (clientId: string) => void;
}

export default function ClientsList({
  clients,
  hasFilters,
  onReset,
  onClientClick,
}: ClientsListProps) {
  if (clients.length === 0) {
    return <ClientEmptyState hasFilters={hasFilters} onReset={onReset} />;
  }

  return (
    <section
      aria-label="Clients"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {clients.map((client) => (
        <ClientCard
          key={client.clientId}
          client={client}
          onClick={onClientClick}
        />
      ))}
    </section>
  );
}