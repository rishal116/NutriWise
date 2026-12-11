import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";

export default function SubscriptionCTA() {
  return (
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

        <Link
          href="#plans"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-50"
        >
          Explore Premium
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}