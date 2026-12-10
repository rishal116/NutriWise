import { Award, CheckCircle2, Star, Users } from "lucide-react";

import { useNutritionistBrowsing } from "@/hooks/user/useNutritionistBrowsing";

type NutritionistStatsProps = {
  stats: ReturnType<typeof useNutritionistBrowsing>["stats"];
};

export default function NutritionistStats({ stats }: NutritionistStatsProps) {
  const items = [
    {
      value: stats ? stats.totalNutritionists.toLocaleString() : "150+",
      label: "Total Nutritionists",
      icon: Users,
      iconClass: "bg-emerald-100/80 text-emerald-700",
      hoverClass: "hover:border-emerald-200",
    },
    {
      value: `${stats?.averageRating ? stats.averageRating.toFixed(1) : "4.9"} ★`,
      label: "Average Rating",
      icon: Star,
      iconClass: "bg-amber-100/80 text-amber-700",
      hoverClass: "hover:border-amber-200",
    },
    {
      value: stats?.totalPeopleCoached
        ? stats.totalPeopleCoached.toLocaleString()
        : "1,200+",
      label: "Clients Coached",
      icon: Award,
      iconClass: "bg-sky-100/80 text-sky-700",
      hoverClass: "hover:border-sky-200",
    },
    {
      value: stats?.totalReviews
        ? stats.totalReviews.toLocaleString()
        : "2.5k+",
      label: "Total Reviews",
      icon: CheckCircle2,
      iconClass: "bg-emerald-100/80 text-emerald-700",
      hoverClass: "hover:border-emerald-200",
    },
  ];

  return (
    <section className="border-b border-slate-200/80 bg-white px-4 py-6 shadow-xs sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`flex items-center gap-3.5 rounded-2xl border border-slate-200/70 bg-slate-50 p-4 transition-all hover:shadow-xs ${item.hoverClass}`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.iconClass}`}
                >
                  <Icon
                    size={22}
                    className={
                      item.label === "Average Rating" ? "fill-amber-400" : ""
                    }
                  />
                </div>

                <div>
                  <span className="block text-lg leading-tight font-extrabold text-slate-900 sm:text-xl">
                    {item.value}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
