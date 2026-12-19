import { ArrowRight, IndianRupee, DollarSign, ShieldCheck } from "lucide-react";

import type { NutritionistPlanDTO } from "@/dtos/user/nutri-plan-browsing/nutri-plan.dto";

import { formatPrice } from "./nutritionist-plans.utils";

interface NutritionistCheckoutBarProps {
  plan: NutritionistPlanDTO | null;
  isOwnProfile: boolean;
  onCheckout: () => void;
}

export default function NutritionistCheckoutBar({
  plan,
  isOwnProfile,
  onCheckout,
}: NutritionistCheckoutBarProps) {
  if (!plan) {
    return null;
  }

  const CurrencyIcon = plan.currency === "INR" ? IndianRupee : DollarSign;

  const isDisabled = isOwnProfile;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Selected Coaching Plan
          </p>

          <h3 className="mt-1 truncate text-base font-bold text-slate-900">
            {plan.title}
          </h3>

          <div className="mt-1 flex items-center gap-1 text-lg font-extrabold text-emerald-700">
            <CurrencyIcon size={18} strokeWidth={2.5} />
            {formatPrice(plan.price, plan.currency)}
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:items-end">
          <button
            type="button"
            onClick={onCheckout}
            disabled={isDisabled}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none sm:w-auto"
          >
            {isOwnProfile ? "Cannot Purchase Own Plan" : "Proceed to Checkout"}

            {!isOwnProfile && <ArrowRight size={18} />}
          </button>

          <p className="flex items-center gap-1 text-xs text-slate-500">
            <ShieldCheck size={14} className="text-emerald-600" />
            Secure checkout
          </p>
        </div>
      </div>
    </div>
  );
}
