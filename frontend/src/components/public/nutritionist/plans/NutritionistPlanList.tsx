import { CheckCircle, Clock, Sparkles } from "lucide-react";

import type { NutritionistPlanListProps } from "./nutritionist-plans.types";

function formatLabel(value: string) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatPrice(
  price: number,
  currency: NutritionistPlanListProps["plans"][number]["currency"],
) {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export default function NutritionistPlanList({
  plans,
  selectedPlan,
  loading,
  onSelect,
}: NutritionistPlanListProps) {
  return (
    <section className="space-y-4 lg:col-span-7">
      <div className="mb-2">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">
          Available Plans
        </h2>
        <p className="mt-0.5 text-sm text-slate-500">
          Select the plan that best fits your goals and lifestyle
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl bg-white p-8 text-center text-sm text-slate-500">
          Loading available plans...
        </div>
      ) : plans.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white p-12 text-center">
          <Sparkles className="mx-auto mb-3 text-emerald-600" size={24} />
          <p className="text-sm font-medium text-slate-400">
            No plans available at the moment
          </p>
        </div>
      ) : (
        plans.map((plan, index) => {
          const isSelected = selectedPlan?.id === plan.id;

          return (
            <button
              type="button"
              key={plan.id}
              onClick={() => onSelect(plan)}
              aria-pressed={isSelected}
              className={`group w-full cursor-pointer rounded-2xl border-2 p-5 text-left transition-all duration-300 sm:p-6 ${
                isSelected
                  ? "border-emerald-500 bg-emerald-50 shadow-lg"
                  : "border-slate-200/80 bg-white hover:border-emerald-300 hover:shadow-lg"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-lg">
                      {plan.title}
                    </h3>

                    {index === 0 && (
                      <span className="flex-shrink-0 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-800">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="mb-3 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-emerald-600" />
                      {plan.durationDays} days
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Sparkles size={13} className="text-emerald-600" />
                      {formatLabel(plan.category)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-shrink-0 flex-col items-end gap-3">
                  <div className="text-right">
                    <p className="mb-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Price
                    </p>
                    <p className="text-xl font-bold text-emerald-700 sm:text-2xl">
                      {formatPrice(plan.price, plan.currency)}
                    </p>
                  </div>

                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border-2 ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-600"
                        : "border-slate-300 group-hover:border-emerald-300"
                    }`}
                  >
                    {isSelected && (
                      <CheckCircle className="text-white" size={16} />
                    )}
                  </span>
                </div>
              </div>
            </button>
          );
        })
      )}
    </section>
  );
}
