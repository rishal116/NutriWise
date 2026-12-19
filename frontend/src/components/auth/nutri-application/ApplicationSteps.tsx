import {
  ClipboardList,
  ShieldCheck,
  FileCheck,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Fill Application",
    description:
      "Provide your qualifications, work experience, specializations, languages, resume, and certifications.",
  },
  {
    icon: ShieldCheck,
    title: "Admin Verification",
    description:
      "Our admin team reviews your documents and verifies your professional background.",
  },
  {
    icon: FileCheck,
    title: "Start Coaching",
    description:
      "Once approved, you'll receive the Nutritionist role and can start accepting clients.",
  },
];

export default function ApplicationSteps() {
  return (
    <section className="mt-8" aria-labelledby="application-steps-heading">
      <h2 id="application-steps-heading" className="sr-only">
        How the nutritionist application process works
      </h2>

      <ol className="grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <li
              key={step.title}
              className="relative rounded-xl border border-slate-200 bg-white p-6 transition hover:border-emerald-200 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div
                  className="rounded-lg bg-emerald-50 p-3"
                  aria-hidden="true"
                >
                  <Icon className="h-6 w-6 text-emerald-600" />
                </div>

                <span
                  className="text-sm font-semibold text-slate-300"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-2 text-sm text-slate-600">{step.description}</p>

              {index < steps.length - 1 && (
                <div
                  className="absolute right-[-13px] top-1/2 hidden -translate-y-1/2 md:block"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-5 w-5 text-slate-300" />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
