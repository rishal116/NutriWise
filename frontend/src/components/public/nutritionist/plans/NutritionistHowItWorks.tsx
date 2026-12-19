import { CheckCircle2, Sparkles, TrendingUp, Users } from "lucide-react";

import type { LucideIcon } from "lucide-react";

interface Step {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const STEPS: Step[] = [
  {
    step: "01",
    title: "Choose a Plan",
    description:
      "Select a coaching programme that matches your nutrition and wellness goals.",
    icon: Sparkles,
  },
  {
    step: "02",
    title: "Get Your Coach",
    description:
      "Connect with your nutritionist and receive personalized professional guidance.",
    icon: Users,
  },
  {
    step: "03",
    title: "Start Growing",
    description:
      "Follow your programme, track your progress, and work towards your goals.",
    icon: TrendingUp,
  },
];

export default function NutritionistHowItWorks() {
  return (
    <section className="mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
            Simple Process
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            How It Works
          </h2>

          <p className="mt-4 text-base leading-7 text-slate-500">
            Your journey towards better nutrition starts with three simple
            steps.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={item.step} className="relative text-center">
                {index !== STEPS.length - 1 && (
                  <div className="absolute left-[65%] top-10 hidden h-px w-[70%] border-t-2 border-dashed border-emerald-200 md:block" />
                )}

                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-700">
                  <Icon size={34} strokeWidth={1.8} />

                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex items-center justify-center gap-2 text-sm font-semibold text-emerald-700">
          <CheckCircle2 size={18} />
          Your personalized nutrition journey starts here.
        </div>
      </div>
    </section>
  );
}
