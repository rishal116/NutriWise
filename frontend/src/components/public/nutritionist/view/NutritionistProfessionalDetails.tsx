
import Link from "next/link";
import { Award, Briefcase, ShieldCheck } from "lucide-react";

import type { NutritionistDetailDTO } from "@/dtos/user/nutri-browsing/nutri-detail.dto";

interface NutritionistProfessionalDetailsProps {
  profile: NutritionistDetailDTO["profile"];
}

function formatLabel(value: string): string {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function formatDate(value: Date | string): string {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function getExperienceDuration(
  startDate: Date | string,
  endDate?: Date | string,
  isCurrent?: boolean,
): string {
  const start = new Date(startDate);
  const end = isCurrent || !endDate ? new Date() : new Date(endDate);

  const totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    end.getMonth() -
    start.getMonth();

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years <= 0 && months <= 0) {
    return "Less than a month";
  }

  return [
    years > 0 ? `${years} ${years === 1 ? "yr" : "yrs"}` : "",
    months > 0 ? `${months} ${months === 1 ? "mo" : "mos"}` : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export default function NutritionistProfessionalDetails({
  profile,
}: NutritionistProfessionalDetailsProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="mb-6 flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900">
        <span className="h-5 w-1 rounded-full bg-emerald-600" />
        Professional Details
      </h3>

      <div className="space-y-6">
        {profile.experiences.length > 0 && (
          <section>
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Briefcase size={12} className="shrink-0 text-emerald-600" />
              Experience
            </p>

            <div className="space-y-2">
              {profile.experiences.map((experience) => (
                <div
                  key={`${experience.role}-${experience.organization}-${experience.startDate}`}
                  className="rounded-xl bg-slate-50 p-3"
                >
                  <p className="text-sm font-semibold leading-snug text-slate-900">
                    {experience.role}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-500">
                    {experience.organization}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {formatDate(experience.startDate)} –{" "}
                    {experience.isCurrent
                      ? "Present"
                      : experience.endDate
                        ? formatDate(experience.endDate)
                        : "Not specified"}
                  </p>

                  <p className="mt-1 text-xs font-medium text-emerald-700">
                    {getExperienceDuration(
                      experience.startDate,
                      experience.endDate,
                      experience.isCurrent,
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {profile.qualifications.length > 0 && (
          <section>
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <Award size={12} className="shrink-0 text-emerald-600" />
              Qualifications
            </p>

            <div className="space-y-2">
              {profile.qualifications.map((qualification) => (
                <div
                  key={`${qualification.degree}-${qualification.institution}-${qualification.year}`}
                  className="rounded-xl bg-slate-50 p-3"
                >
                  <p className="text-sm font-semibold leading-snug text-slate-900">
                    {qualification.degree}
                  </p>

                  {qualification.fieldOfStudy && (
                    <p className="mt-0.5 text-xs text-slate-600">
                      {qualification.fieldOfStudy}
                    </p>
                  )}

                  <p className="mt-0.5 text-xs text-slate-500">
                    {qualification.institution} · {qualification.year}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {profile.certifications.length > 0 && (
          <section>
            <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              <ShieldCheck size={12} className="shrink-0 text-emerald-600" />
              Certifications
            </p>

            <div className="space-y-2">
              {profile.certifications.map((certification) => (
                <div
                  key={`${certification.name}-${certification.issuedBy}`}
                  className="rounded-xl bg-slate-50 p-3"
                >
                  <p className="text-sm font-semibold leading-snug text-slate-900">
                    {certification.name}
                  </p>

                  <p className="mt-0.5 text-xs text-slate-500">
                    Issued by {certification.issuedBy}
                  </p>

                  {certification.issuedAt && (
                    <p className="mt-1 text-xs text-slate-500">
                      Issued: {formatDate(certification.issuedAt)}
                    </p>
                  )}

                  {certification.expiresAt && (
                    <p className="mt-0.5 text-xs text-slate-500">
                      Expires: {formatDate(certification.expiresAt)}
                    </p>
                  )}

                  {certification.certificateUrl && (
                    <Link
                      href={certification.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-emerald-700 hover:underline"
                    >
                      View certificate →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {profile.specializations.length > 0 && (
          <section>
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Specializations
            </p>

            <div className="flex flex-wrap gap-2">
              {profile.specializations.map((specialization) => (
                <span
                  key={specialization}
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                >
                  {formatLabel(specialization)}
                </span>
              ))}
            </div>
          </section>
        )}

        {profile.languages.length > 0 && (
          <section>
            <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Languages
            </p>

            <div className="flex flex-wrap gap-2">
              {profile.languages.map((language) => (
                <span
                  key={language}
                  className="rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
                >
                  {formatLabel(language)}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
