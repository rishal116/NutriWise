
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Crown,
  Dumbbell,
  HeartPulse,
  LockKeyhole,
  MessageCircle,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";

type BillingPeriod = "monthly" | "yearly";

const plans = {
  monthly: {
    name: "Monthly",
    price: 499,
    period: "month",
    description: "Flexible access to premium nutrition coaching.",
  },
  yearly: {
    name: "Yearly",
    price: 3999,
    period: "year",
    description: "Long-term commitment to a healthier lifestyle.",
  },
};

const premiumFeatures = [
  {
    icon: Target,
    title: "Exclusive challenges",
    description:
      "Unlock premium health and fitness challenges with complete daily activities.",
  },
  {
    icon: Dumbbell,
    title: "Personalized programs",
    description:
      "Access structured nutrition and wellness programs designed for your goals.",
  },
  {
    icon: MessageCircle,
    title: "Expert consultations",
    description:
      "Get more opportunities to connect with qualified nutrition professionals.",
  },
  {
    icon: HeartPulse,
    title: "Advanced progress tracking",
    description:
      "Monitor your health journey and understand your progress over time.",
  },
  {
    icon: Sparkles,
    title: "Premium resources",
    description:
      "Explore exclusive educational resources and expert recommendations.",
  },
  {
    icon: Zap,
    title: "Complete premium access",
    description:
      "Enjoy premium features and content available throughout your membership.",
  },
];

const comparisonFeatures = [
  { name: "Browse public challenges", free: true, premium: true },
  { name: "Access free challenge days", free: true, premium: true },
  { name: "Access premium challenges", free: false, premium: true },
  { name: "Access premium challenge days", free: false, premium: true },
  { name: "Explore public resources", free: true, premium: true },
  { name: "Access premium resources", free: false, premium: true },
  { name: "Premium programs", free: false, premium: true },
  { name: "Advanced progress features", free: false, premium: true },
];

const faqs = [
  {
    question: "What is NutriWise Premium?",
    answer:
      "NutriWise Premium gives you access to exclusive challenges, premium content, programs, and additional wellness features.",
  },
  {
    question: "Can I use NutriWise without a subscription?",
    answer:
      "Yes! You can continue using free NutriWise features, including publicly available challenges and resources.",
  },
  {
    question: "What happens when my subscription expires?",
    answer:
      "Your premium access will end when your subscription expires. You can continue using features available to free users.",
  },
  {
    question: "Can I upgrade from a monthly to a yearly plan?",
    answer:
      "You can choose a different available plan when purchasing or renewing your subscription. The applicable billing terms will be shown before payment.",
  },
  {
    question: "Is my payment secure?",
    answer:
      "Payments should be processed through NutriWise's configured secure payment provider. Always review the payment details before confirming.",
  },
];

function FeatureCheck({ included }: { included: boolean }) {
  return included ? (
    <CheckCircle2
      className="mx-auto h-5 w-5 text-emerald-600"
      aria-label="Included"
    />
  ) : (
    <X
      className="mx-auto h-5 w-5 text-slate-300"
      aria-label="Not included"
    />
  );
}

export default function SubscriptionPage() {
  const [billingPeriod, setBillingPeriod] =
    useState<BillingPeriod>("monthly");

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const selectedPlan = plans[billingPeriod];

  const yearlySavings =
    plans.monthly.price * 12 - plans.yearly.price;

  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="border-b border-emerald-100 bg-emerald-50/50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700">
              <Crown className="h-4 w-4" />
              NutriWise Premium
            </div>

            <h1 className="mt-7 max-w-xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Invest in your health.
              <span className="mt-2 block text-emerald-700">
                Unlock your potential.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">
              Take your wellness journey further with exclusive challenges,
              personalized programs, premium resources, and more.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#plans"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
              >
                Explore plans
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#comparison"
                className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-white px-6 py-3.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
              >
                Compare plans
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Flexible plans
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Secure checkout
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-emerald-600" />
                Free plan available
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-emerald-200 bg-white p-7 shadow-xl shadow-emerald-900/5 sm:p-10">
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
                  <Crown className="h-7 w-7 text-emerald-700" />
                </div>

                <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-emerald-800">
                  Premium
                </span>
              </div>

              <h2 className="mt-7 text-2xl font-bold text-slate-900">
                More than a subscription.
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                A complete experience to support your journey towards
                healthier habits and better nutrition.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Unlock exclusive challenges",
                  "Explore premium programs",
                  "Access exclusive resources",
                  "Track your progress",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                      <Check className="h-4 w-4 text-emerald-700" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-emerald-50 p-5">
                <p className="text-sm font-medium text-emerald-800">
                  Your wellness journey starts here.
                </p>
                <p className="mt-1 text-xs leading-5 text-emerald-700">
                  Choose the membership that works for you.
                </p>
              </div>
            </div>

            <div className="absolute -right-3 -top-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg sm:-right-5">
              <Sparkles className="h-7 w-7" />
            </div>
          </div>
        </div>
      </section>

      {/* Premium benefits */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Premium benefits
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to move forward
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Get more from your wellness journey with exclusive features
            designed to support your progress.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {premiumFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-2xl border border-emerald-100 bg-white p-7 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50">
                  <Icon className="h-6 w-6 text-emerald-700" />
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Pricing */}
      <section id="plans" className="border-y border-emerald-100 bg-emerald-50/40">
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

          <div className="mt-10 flex justify-center">
            <div className="inline-flex rounded-xl border border-emerald-200 bg-white p-1.5">
              <button
                type="button"
                onClick={() => setBillingPeriod("monthly")}
                aria-pressed={billingPeriod === "monthly"}
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                  billingPeriod === "monthly"
                    ? "bg-emerald-700 text-white shadow-sm"
                    : "text-slate-600 hover:bg-emerald-50"
                }`}
              >
                Monthly
              </button>

              <button
                type="button"
                onClick={() => setBillingPeriod("yearly")}
                aria-pressed={billingPeriod === "yearly"}
                className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
                  billingPeriod === "yearly"
                    ? "bg-emerald-700 text-white shadow-sm"
                    : "text-slate-600 hover:bg-emerald-50"
                }`}
              >
                Yearly
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    billingPeriod === "yearly"
                      ? "bg-white text-emerald-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  SAVE
                </span>
              </button>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-xl">
            <article className="relative overflow-hidden rounded-3xl border-2 border-emerald-600 bg-white p-7 shadow-xl shadow-emerald-900/5 sm:p-10">
              <div className="absolute right-0 top-0 rounded-bl-2xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white">
                PREMIUM MEMBERSHIP
              </div>

              <div className="mt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                  <Crown className="h-6 w-6 text-emerald-700" />
                </div>

                <h3 className="mt-5 text-2xl font-bold text-slate-900">
                  NutriWise Premium
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {selectedPlan.description}
                </p>
              </div>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-5xl font-bold tracking-tight text-slate-900">
                  ₹{selectedPlan.price.toLocaleString("en-IN")}
                </span>

                <span className="mb-2 text-sm text-slate-500">
                  / {selectedPlan.period}
                </span>
              </div>

              {billingPeriod === "yearly" && (
                <p className="mt-3 text-sm font-semibold text-emerald-700">
                  Save ₹{yearlySavings.toLocaleString("en-IN")} compared
                  with 12 monthly payments.
                </p>
              )}

              <div className="my-8 h-px bg-emerald-100" />

              <p className="text-sm font-semibold text-slate-900">
                Everything included:
              </p>

              <ul className="mt-5 space-y-4">
                {[
                  "All premium challenges and activities",
                  "Exclusive wellness programs",
                  "Premium learning resources",
                  "Advanced progress tracking",
                  "Premium member access",
                  "Access to eligible expert services",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                disabled
                className="mt-9 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-4 text-sm font-bold text-white opacity-70"
                title="Connect your subscription checkout API to enable payments"
              >
                Continue to checkout
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-4 text-center text-xs leading-5 text-slate-500">
                Pricing shown is illustrative. Final payment terms will be
                displayed during checkout.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section
        id="comparison"
        className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
            Compare memberships
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Free vs Premium
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            See what is included in each membership.
          </p>
        </div>

        <div className="mt-12 overflow-x-auto rounded-2xl border border-emerald-100">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="bg-emerald-50">
                <th className="px-6 py-5 text-sm font-bold text-slate-900">
                  Features
                </th>
                <th className="px-6 py-5 text-center text-sm font-bold text-slate-700">
                  Free
                </th>
                <th className="px-6 py-5 text-center text-sm font-bold text-emerald-800">
                  Premium
                </th>
              </tr>
            </thead>

            <tbody>
              {comparisonFeatures.map((feature) => (
                <tr
                  key={feature.name}
                  className="border-t border-emerald-100"
                >
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">
                    {feature.name}
                  </td>

                  <td className="px-6 py-4 text-center">
                    <FeatureCheck included={feature.free} />
                  </td>

                  <td className="px-6 py-4 text-center">
                    <FeatureCheck included={feature.premium} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-emerald-100 bg-emerald-50/40">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
              Frequently asked questions
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Got questions?
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Here are some answers to help you get started.
            </p>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <article
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-emerald-100 bg-white"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-900 sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`text-xl font-medium text-emerald-700 transition-transform ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-emerald-100 px-6 py-5">
                      <p className="text-sm leading-7 text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-white px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl bg-emerald-800 px-7 py-12 text-center sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
            <Crown className="h-7 w-7 text-white" />
          </div>

          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl">
            Ready to take the next step?
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-emerald-100">
            Start building healthier habits and get more from your NutriWise
            experience.
          </p>

          <a
            href="#plans"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
          >
            Explore Premium
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-emerald-800"
          >
            NutriWise
          </Link>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} NutriWise. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-sm font-medium text-emerald-700 transition hover:text-emerald-900"
          >
            Back to home
          </Link>
        </div>
      </footer>
    </main>
  );
}
