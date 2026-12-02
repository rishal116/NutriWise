
import Image from "next/image";
import { ArrowLeft, CalendarDays, Layers3 } from "lucide-react";

import type { ClientDetailsResponseDTO } from "@/dtos/nutritionist/client/client-response.dto";

interface ClientDetailsHeaderProps {
  client: ClientDetailsResponseDTO;
  onBack: () => void;
}

function getInitials(fullName: string): string {
  return (
    fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  );
}

export default function ClientDetailsHeader({
  client,
  onBack,
}: ClientDetailsHeaderProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Profile section */}
      <div className="px-5 pt-6 sm:px-7 sm:pt-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            {client.profileImage ? (
              <Image
                src={client.profileImage}
                alt={`${client.fullName}'s profile`}
                width={88}
                height={88}
                sizes="88px"
                className="size-20 shrink-0 rounded-2xl border border-slate-200 bg-slate-50 object-cover sm:size-22"
              />
            ) : (
              <div
                role="img"
                aria-label={`${client.fullName}'s avatar`}
                className="flex size-20 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-2xl font-bold text-slate-700 sm:size-22"
              >
                {getInitials(client.fullName)}
              </div>
            )}

            <div className="min-w-0">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Client profile
              </p>

              <h1 className="break-words text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {client.fullName}
              </h1>

              <p className="mt-1 break-all text-sm text-slate-500">
                {client.email}
              </p>
            </div>
          </div>

          {/* Program count */}
          <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-white text-slate-600 shadow-sm">
              <Layers3 size={17} aria-hidden="true" />
            </span>

            <div>
              <p className="text-base font-bold tabular-nums text-slate-900">
                {client.programs.length}
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                {client.programs.length === 1 ? "Program" : "Programs"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div className="flex min-w-0 items-center gap-2 text-xs text-slate-500">
          <CalendarDays size={15} className="shrink-0" aria-hidden="true" />

          <span className="truncate">
            Client ID:{" "}
            <span className="font-semibold text-slate-700">
              {client.clientId}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-10 w-fit cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to clients
        </button>
      </div>
    </section>
  );
}
