import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

interface LegalSection {
  title: string;
  content: ReactNode;
}

interface LegalPageProps {
  title: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export default function LegalPage({
  title,
  description,
  lastUpdated,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="border-b border-emerald-100 bg-emerald-50/60">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-20">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-emerald-700 transition hover:text-emerald-900"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <ShieldCheck size={25} />
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700">
            NutriWise Legal
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            {title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            {description}
          </p>

          <p className="mt-6 text-sm text-slate-500">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="mb-10 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-5">
          <p className="text-sm leading-7 text-slate-700">
            Please read this document carefully. By accessing or using
            NutriWise, you acknowledge that you have read and understood the
            applicable terms and policies.
          </p>
        </div>

        <div className="space-y-10">
          {sections.map((section, index) => (
            <article key={section.title} className="scroll-mt-24">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-sm font-bold text-emerald-700">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-bold text-slate-950 sm:text-xl">
                    {section.title}
                  </h2>

                  <div className="mt-3 space-y-3 text-sm leading-7 text-slate-600 sm:text-base">
                    {section.content}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-slate-200 pt-8">
          <h2 className="text-lg font-bold text-slate-950">Need help?</h2>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            If you have questions about this document, please contact the
            NutriWise support team through the contact details published on our
            website.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/terms-of-service"
              className="rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              Terms of Service
            </Link>

            <Link
              href="/refund-policy"
              className="rounded-xl border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
