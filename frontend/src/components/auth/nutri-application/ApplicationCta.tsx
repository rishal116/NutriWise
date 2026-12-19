import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ApplicationCTA() {
  return (
    <section
      className="mt-8 rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      aria-labelledby="application-cta-heading"
    >
      <h2
        id="application-cta-heading"
        className="text-2xl font-semibold text-slate-900"
      >
        Ready to join NutriWise?
      </h2>

      <p className="mt-3 text-slate-600">
        Complete your professional profile and submit your application for
        review.
      </p>

      <Link
        href="/user/nutritionist/application/form"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        Apply Now
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
