
import { UsersRound } from "lucide-react";

interface ClientsHeaderProps {
  clientCount: number;
  hasMore: boolean;
  loading: boolean;
  loadError: boolean;
}

export default function ClientsHeader({
  clientCount,
  hasMore,
  loading,
  loadError,
}: ClientsHeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Your Clients
        </h1>

        <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-500">
          Manage your clients, explore their programs, and monitor their
          progress.
        </p>
      </div>

      {!loading && !loadError && (
        <div className="inline-flex w-fit items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <span className="flex size-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <UsersRound size={17} aria-hidden="true" />
          </span>

          <div>
            <p className="text-sm font-bold tabular-nums text-slate-900">
              {clientCount}
              {hasMore ? "+" : ""}
            </p>
            <p className="text-[11px] font-medium text-slate-500">
              Clients loaded
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
