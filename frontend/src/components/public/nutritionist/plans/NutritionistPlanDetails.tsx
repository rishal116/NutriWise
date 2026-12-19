import {
  Check,
  Lightbulb,
  Sparkles,
  IndianRupee,
  DollarSign,
  CalendarDays,
} from "lucide-react";

import type { NutritionistPlanDTO } from "@/dtos/user/nutri-plan-browsing/nutri-plan.dto";
import { PLATFORM_FEATURES } from "@/constants/common/platform-features";
import { formatPrice } from "./nutritionist-plans.utils";

interface NutritionistPlanDetailsProps {
  plan: NutritionistPlanDTO | null;
}

export default function NutritionistPlanDetails({
  plan,
}: NutritionistPlanDetailsProps) {
  if (!plan) {
    return (
      <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50">
          <Sparkles className="h-8 w-8 text-emerald-600" />
        </div>

        <h3 className="text-lg font-bold text-slate-800">
          Select a coaching plan
        </h3>

        <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
          Choose a plan to explore its pricing, features, and what is included.
        </p>
      </div>
    );
  }

  const CurrencyIcon = plan.currency === "INR" ? IndianRupee : DollarSign;

  const pricePerDay = plan.price / plan.durationDays;

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
            Plan Details
          </span>

          <span className="flex items-center gap-1.5 text-sm font-medium text-slate-500">
            <CalendarDays size={16} />
            {plan.durationDays} Days
          </span>
        </div>

        <h2 className="text-2xl font-bold text-slate-900">{plan.title}</h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          {plan.description}
        </p>

        <p className="mt-3 inline-flex rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
          {plan.category.replace(/_/g, " ")}
        </p>
      </div>

      <div className="p-6">
        <div className="rounded-2xl bg-emerald-50 p-5">
          <p className="text-sm font-semibold text-emerald-800">
            Your Investment
          </p>

          <div className="mt-2 flex items-center gap-1">
            <CurrencyIcon size={28} className="text-emerald-700" />

            <span className="text-4xl font-extrabold tracking-tight text-emerald-900">
              {formatPrice(plan.price, plan.currency)}
            </span>
          </div>

          <p className="mt-2 text-xs font-medium text-emerald-700">
            Approximately {formatPrice(pricePerDay, plan.currency)} per day
          </p>
        </div>

        <div className="mt-7">
          <h3 className="text-base font-bold text-slate-900">
            What&apos;s Included
          </h3>

          <ul className="mt-4 space-y-3">
            {plan.features.map((feature, index) => (
              <li key={`${feature}-${index}`} className="flex gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <Check size={13} className="text-emerald-700" />
                </span>

                <span className="text-sm leading-6 text-slate-600">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 border-t border-slate-100 pt-6">
          <h3 className="text-base font-bold text-slate-900">
            Platform Benefits
          </h3>

          <ul className="mt-4 space-y-3">
            {PLATFORM_FEATURES.map((feature, index) => (
              <li key={`${feature}-${index}`} className="flex gap-3">
                <Check size={17} className="mt-0.5 shrink-0 text-emerald-600" />

                <span className="text-sm leading-6 text-slate-600">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

          <div>
            <p className="text-sm font-bold text-amber-900">Pro Tip</p>

            <p className="mt-1 text-xs leading-5 text-amber-800">
              Consistency is the key to achieving your nutrition and wellness
              goals. Follow your plan and stay connected with your nutritionist.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
