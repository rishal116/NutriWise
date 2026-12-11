"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Crown } from "lucide-react";

import { publicSubscriptionService } from "@/services/public/public-subscription.service";
import type { PublicSubscriptionPlanResponseDTO } from "@/dtos/public/subscription/public-subscription-response.dto";

type BillingPeriod = "monthly" | "yearly";

function formatPrice(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatFeatureName(key: string): string {
  return key
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function PricingSkeleton() {
  return (
    <div className="mx-auto mt-10 max-w-xl animate-pulse rounded-3xl border border-emerald-100 bg-white p-7 sm:p-10">
      <div className="h-12 w-12 rounded-xl bg-emerald-100" />
      <div className="mt-6 h-7 w-48 rounded bg-slate-100" />
      <div className="mt-3 h-4 w-full rounded bg-slate-100" />
      <div className="mt-8 h-12 w-40 rounded bg-slate-100" />
      <div className="mt-8 space-y-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-5 rounded bg-slate-100" />
        ))}
      </div>
    </div>
  );
}

export default function SubscriptionPricing() {
  const [plans, setPlans] = useState<PublicSubscriptionPlanResponseDTO[]>([]);
  const [billingPeriod, setBillingPeriod] = useState<BillingPeriod>("monthly");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isMounted = true;

    const fetchPlans = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await publicSubscriptionService.getPlans("user");

        if (isMounted) {
          setPlans(response.data ?? []);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load subscription plans. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchPlans();

    return () => {
      isMounted = false;
    };
  }, [retryCount]);

  const monthlyPlan = plans.find((plan) => plan.billing.interval === "monthly");

  const yearlyPlan = plans.find((plan) => plan.billing.interval === "yearly");

  const selectedPlan =
    plans.find((plan) => plan.billing.interval === billingPeriod) ??
    monthlyPlan ??
    yearlyPlan;

  const yearlySavings =
    monthlyPlan && yearlyPlan
      ? monthlyPlan.billing.amount * 12 - yearlyPlan.billing.amount
      : 0;

  const hasMonthlyPlan = Boolean(monthlyPlan);
  const hasYearlyPlan = Boolean(yearlyPlan);

  return (
    <section
      id="plans"
      className="scroll-mt-20 border-y border-emerald-100 bg-emerald-50/40"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Membership plans
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Choose your premium plan
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Choose a billing period that fits your goals and lifestyle.
          </p>
        </div>

        {isLoading ? (
          <PricingSkeleton />
        ) : error ? (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-red-200 bg-white p-8 text-center">
            <p className="font-semibold text-slate-900">Unable to load plans</p>

            <p className="mt-2 text-sm text-slate-600">{error}</p>

            <button
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
              className="mt-5 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Try again
            </button>
          </div>
        ) : plans.length === 0 ? (
          <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-emerald-100 bg-white p-8 text-center">
            <Crown className="mx-auto h-10 w-10 text-emerald-600" />

            <h3 className="mt-4 text-lg font-bold text-slate-900">
              No plans available
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              There are currently no published subscription plans. Please check
              back later.
            </p>
          </div>
        ) : (
          <>
            {(hasMonthlyPlan || hasYearlyPlan) && (
              <div className="mt-10 flex justify-center">
                <div className="inline-flex rounded-xl border border-emerald-200 bg-white p-1.5">
                  {hasMonthlyPlan && (
                    <button
                      type="button"
                      onClick={() => setBillingPeriod("monthly")}
                      aria-pressed={
                        (selectedPlan?.billing.interval ?? billingPeriod) ===
                        "monthly"
                      }
                      className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                        selectedPlan?.billing.interval === "monthly"
                          ? "bg-emerald-700 text-white shadow-sm"
                          : "text-slate-600 hover:bg-emerald-50"
                      }`}
                    >
                      Monthly
                    </button>
                  )}

                  {hasYearlyPlan && (
                    <button
                      type="button"
                      onClick={() => setBillingPeriod("yearly")}
                      aria-pressed={selectedPlan?.billing.interval === "yearly"}
                      className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                        selectedPlan?.billing.interval === "yearly"
                          ? "bg-emerald-700 text-white shadow-sm"
                          : "text-slate-600 hover:bg-emerald-50"
                      }`}
                    >
                      Yearly
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          selectedPlan?.billing.interval === "yearly"
                            ? "bg-white text-emerald-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                      >
                        SAVE
                      </span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {selectedPlan && (
              <article className="relative mx-auto mt-10 max-w-xl overflow-hidden rounded-3xl border-2 border-emerald-600 bg-white p-7 shadow-xl shadow-emerald-900/5 sm:p-10">
                <div className="absolute right-0 top-0 rounded-bl-2xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white">
                  PREMIUM MEMBERSHIP
                </div>

                <div className="mt-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                    <Crown className="h-6 w-6 text-emerald-700" />
                  </div>

                  <h3 className="mt-5 text-2xl font-bold text-slate-900">
                    {selectedPlan.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {selectedPlan.description}
                  </p>
                </div>

                <div className="mt-8 flex items-end gap-2">
                  <span className="text-5xl font-bold tracking-tight text-slate-900">
                    {formatPrice(
                      selectedPlan.billing.amount,
                      selectedPlan.billing.currency,
                    )}
                  </span>

                  <span className="mb-2 text-sm capitalize text-slate-500">
                    / {selectedPlan.billing.interval.replace("ly", "")}
                  </span>
                </div>

                {selectedPlan.billing.interval === "yearly" &&
                  monthlyPlan &&
                  yearlyPlan &&
                  yearlySavings > 0 && (
                    <p className="mt-3 text-sm font-semibold text-emerald-700">
                      Save{" "}
                      {formatPrice(
                        yearlySavings,
                        selectedPlan.billing.currency,
                      )}{" "}
                      compared with 12 monthly payments.
                    </p>
                  )}

                <div className="my-8 h-px bg-emerald-100" />

                <p className="text-sm font-semibold text-slate-900">
                  Included features:
                </p>

                {selectedPlan.features.some((feature) => feature.enabled) ? (
                  <ul className="mt-5 space-y-4">
                    {selectedPlan.features
                      .filter((feature) => feature.enabled)
                      .map((feature) => (
                        <li
                          key={feature.key}
                          className="flex items-start gap-3 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                          <span>{formatFeatureName(feature.key)}</span>
                        </li>
                      ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-sm text-slate-500">
                    Plan features will be announced soon.
                  </p>
                )}

                <button
                  type="button"
                  disabled
                  title="Subscription checkout is not available yet."
                  className="mt-9 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-4 text-sm font-bold text-white opacity-70"
                >
                  Continue to checkout
                  <ArrowRight className="h-4 w-4" />
                </button>

                <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                  Review your plan and billing details before completing your
                  purchase.
                </p>
              </article>
            )}
          </>
        )}
      </div>
    </section>
  );
}
