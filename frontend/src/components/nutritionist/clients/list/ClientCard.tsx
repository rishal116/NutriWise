
import {
  ArrowUpRight,
  CalendarDays,
  Layers3,
  LoaderCircle,
} from "lucide-react";
import { useState } from "react";

import type {
  ClientListItemDTO,
  ClientProgramSummaryDTO,
  ProgramStatus,
} from "@/dtos/nutritionist/client/client-response.dto";

import ClientAvatar from "./ClientAvatar";
import ClientProgramProgress from "./ClientProgramProgress";
import ClientStatusBadge from "./ClientStatusBadge";

interface ClientCardProps {
  client: ClientListItemDTO;
  onClick: (clientId: string) => void;
}

const PROGRAM_PRIORITY: ProgramStatus[] = [
  "active",
  "upcoming",
  "paused",
  "completed",
  "cancelled",
];

function getPrimaryProgram(
  programs: ClientProgramSummaryDTO[],
): ClientProgramSummaryDTO | null {
  for (const status of PROGRAM_PRIORITY) {
    const program = programs.find((item) => item.programStatus === status);

    if (program) {
      return program;
    }
  }

  return programs[0] ?? null;
}

function formatDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function ClientCard({
  client,
  onClick,
}: ClientCardProps) {
  const [isLoading, setIsLoading] = useState(false);

  const programs = client.programs ?? [];
  const primaryProgram = getPrimaryProgram(programs);
  const additionalPrograms = Math.max(0, programs.length - 1);

  const handleClick = () => {
    if (isLoading) return;

    setIsLoading(true);
    onClick(client.clientId);
  };

  return (
    <article className="group relative flex h-full min-h-[310px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
      <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500" />

      <div className="flex flex-1 flex-col p-4">
        {/* Client information */}
        <div className="flex items-center gap-3">
          <ClientAvatar client={client} size="lg" />

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-bold text-slate-900">
              {client.fullName}
            </h2>
            <p className="mt-1 text-xs text-slate-500">Client</p>
          </div>

          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-100">
            <ArrowUpRight size={17} aria-hidden="true" />
          </span>
        </div>

        <div className="my-4 border-t border-slate-100" />

        {/* Program information */}
        {primaryProgram ? (
          <div className="flex flex-1 flex-col">
            <div className="mb-3 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                  Primary program
                </p>
                <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-slate-800">
                  {primaryProgram.planTitle}
                </h3>
              </div>

              <ClientStatusBadge status={primaryProgram.programStatus} />
            </div>

            <ClientProgramProgress program={primaryProgram} />

            {/* Dates */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3">
              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-1.5 text-slate-400">
                  <CalendarDays size={13} aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Started
                  </span>
                </div>
                <p className="truncate text-xs font-semibold text-slate-700">
                  {formatDate(primaryProgram.startDate)}
                </p>
              </div>

              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-1.5 text-slate-400">
                  <CalendarDays size={13} aria-hidden="true" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide">
                    Ends
                  </span>
                </div>
                <p className="truncate text-xs font-semibold text-slate-700">
                  {formatDate(primaryProgram.endDate)}
                </p>
              </div>
            </div>

            {/* Program count */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                <Layers3 size={14} aria-hidden="true" />
                {programs.length}{" "}
                {programs.length === 1 ? "program" : "programs"}
              </span>

              {additionalPrograms > 0 && (
                <span className="rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700">
                  +{additionalPrograms} more
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-5 text-center">
            <span className="mb-2 flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
              <Layers3 size={20} aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-slate-700">
              No program assigned
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Open the client profile to view their details.
            </p>
          </div>
        )}

        {/* Footer action */}
        <div className="mt-4 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={handleClick}
            disabled={isLoading}
            className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-left transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 disabled:cursor-wait disabled:opacity-70"
          >
            <span className="text-xs font-semibold text-slate-600">
              {isLoading ? "Opening profile..." : "View client details"}
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
              {isLoading ? (
                <>
                  <LoaderCircle size={14} className="animate-spin" />
                  Loading
                </>
              ) : (
                <>
                  View Profile
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
