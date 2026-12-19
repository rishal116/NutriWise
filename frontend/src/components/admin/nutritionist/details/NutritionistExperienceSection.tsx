import { Briefcase } from "lucide-react";

import type { ExperienceDto } from "@/dtos/admin/nutritionist/admin-nutritionist-details.dto";

import DetailsCard, { EmptyText } from "./DetailsCard";

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getExperienceDuration(startDate: string, endDate?: string) {
  const start = new Date(startDate);
  const end = endDate ? new Date(endDate) : new Date();

  const totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) return `${months} mos`;
  if (months === 0) return `${years} yrs`;

  return `${years} yrs ${months} mos`;
}

export default function NutritionistExperienceSection({
  experiences,
}: {
  experiences: ExperienceDto[];
}) {
  return (
    <DetailsCard icon={Briefcase} title="Experience">
      {experiences.length ? (
        <ol className="space-y-6">
          {experiences.map((exp) => (
            <li
              key={`${exp.organization}-${exp.role}-${exp.startDate}`}
              className="relative border-l border-admin-border pl-6"
            >
              <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-admin-accent ring-4 ring-admin-surface" />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-bold text-admin-text">
                  {exp.role}
                </p>

                <span className="w-fit rounded-lg bg-admin-surface-hover px-2.5 py-1 text-xs font-bold text-admin-muted">
                  {getExperienceDuration(exp.startDate, exp.endDate)}
                </span>
              </div>

              <p className="text-sm font-semibold text-admin-accent">
                {exp.organization}
              </p>

              <p className="mt-1 text-xs text-admin-muted">
                {formatDate(exp.startDate)} -{" "}
                {exp.isCurrent
                  ? "Present"
                  : exp.endDate
                    ? formatDate(exp.endDate)
                    : "Not specified"}
              </p>
            </li>
          ))}
        </ol>
      ) : (
        <EmptyText>No experience listed</EmptyText>
      )}
    </DetailsCard>
  );
}