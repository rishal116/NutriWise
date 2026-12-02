
import type { ClientProgramSummaryDTO } from "@/dtos/nutritionist/client/client-response.dto";

import ClientProgramCard from "./ClientProgramCard";
import ClientProgramsEmptyState from "./ClientProgramsEmptyState";

interface ClientProgramsSectionProps {
  clientId: string;
  programs: ClientProgramSummaryDTO[];
}

export default function ClientProgramsSection({
  clientId,
  programs,
}: ClientProgramsSectionProps) {
  const programCount = programs.length;

  return (
    <section aria-labelledby="client-programs-heading" className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="client-programs-heading"
            className="text-lg font-bold tracking-tight text-slate-900"
          >
            Nutrition programs
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Review program status, progress, and scheduled dates.
          </p>
        </div>

        <span className="w-fit rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">
          {programCount} {programCount === 1 ? "program" : "programs"}
        </span>
      </div>

      {programCount === 0 ? (
        <ClientProgramsEmptyState />
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {programs.map((program) => (
            <ClientProgramCard
              key={program.userProgramId}
              clientId={clientId}
              program={program}
            />
          ))}
        </div>
      )}
    </section>
  );
}
