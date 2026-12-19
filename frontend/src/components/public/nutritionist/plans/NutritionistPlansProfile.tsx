import Image from "next/image";
import { Award, Star, Users, TrendingUp } from "lucide-react";

import type { NutritionistPlansProfileProps } from "./nutritionist-plans.types";

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function NutritionistPlansProfile({
  profile,
}: NutritionistPlansProfileProps) {
  const { user, profile: nutritionistProfile } = profile;
  const isTopCoach = nutritionistProfile.coachLevel === "top_coach";

  const stats = [
    {
      icon: Star,
      label: "Rating",
      value: `${nutritionistProfile.rating?.toFixed(1) ?? "0.0"}/5`,
      badgeClass: "bg-amber-100/80 text-amber-700",
    },
    {
      icon: Users,
      label: "Clients",
      value: nutritionistProfile.totalPeopleCoached ?? 0,
      badgeClass: "bg-sky-100/80 text-sky-700",
    },
    {
      icon: TrendingUp,
      label: "Experience",
      value: `${nutritionistProfile.totalExperienceYears ?? 0} yrs`,
      badgeClass: "bg-emerald-100/80 text-emerald-700",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 pb-6 pt-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex min-w-0 flex-1 flex-col items-center gap-6 sm:flex-row sm:items-start">
            <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-full shadow-lg ring-4 ring-white sm:h-32 sm:w-32 lg:h-36 lg:w-36">
              <Image
                src={user.profileImage || "/images/images.jpg"}
                alt={user.fullName}
                fill
                sizes="(min-width: 1024px) 144px, (min-width: 640px) 128px, 112px"
                className="object-cover"
              />

              {isTopCoach && (
                <div className="absolute right-0 top-0 rounded-full bg-amber-500 p-1.5 shadow-sm">
                  <Award className="text-white" size={15} />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="mb-1 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <h2 className="truncate text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                  {user.fullName}
                </h2>

                <span
                  className={`inline-flex flex-shrink-0 items-center rounded-full border px-3 py-1 text-[11px] font-semibold ${
                    isTopCoach
                      ? "border-amber-200 bg-amber-50 text-amber-800"
                      : "border-emerald-200 bg-emerald-50 text-emerald-700"
                  }`}
                >
                  {isTopCoach
                    ? "★ Top Coach"
                    : formatLabel(nutritionistProfile.coachLevel)}
                </span>
              </div>

              <p className="mb-5 text-sm font-medium text-slate-400">
                Certified Nutrition Coach
              </p>

              <div className="flex flex-wrap justify-center gap-4 sm:justify-start">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div key={stat.label} className="flex items-center gap-2">
                      <div
                        className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg ${stat.badgeClass}`}
                      >
                        <Icon size={15} />
                      </div>

                      <div className="text-left">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {stat.label}
                        </p>
                        <p className="text-sm font-bold text-slate-900">
                          {stat.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
