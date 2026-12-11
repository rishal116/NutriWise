import Link from "next/link";
import {
  ArrowRight,
  Check,
  Crown,
  Sparkles,
} from "lucide-react";

const premiumHighlights = [
  "Unlock exclusive challenges",
  "Explore premium programs",
  "Access exclusive resources",
  "Track your progress",
];

export default function SubscriptionHero() {
  return (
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
            <Link
              href="#plans"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              Explore plans
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#comparison"
              className="inline-flex items-center justify-center rounded-xl border border-emerald-200 bg-white px-6 py-3.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
            >
              Compare plans
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
            {["Flexible plans", "Secure checkout", "Free plan available"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-600" />
                  {item}
                </span>
              ),
            )}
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
              A complete experience to support your journey towards healthier
              habits and better nutrition.
            </p>

            <ul className="mt-8 space-y-4">
              {premiumHighlights.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                    <Check className="h-4 w-4 text-emerald-700" />
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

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
  );
}