import { FileCheck } from "lucide-react";

export default function ApplicationHero() {
  return (
    <header className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="rounded-xl bg-emerald-50 p-3" aria-hidden="true">
          <FileCheck className="h-7 w-7 text-emerald-600" />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Become a Nutritionist
          </h1>

          <p className="mt-2 text-slate-600">
            Apply to become a verified nutritionist on NutriWise and start
            helping people achieve healthier lives through personalized
            nutrition guidance.
          </p>
        </div>
      </div>
    </header>
  );
}
