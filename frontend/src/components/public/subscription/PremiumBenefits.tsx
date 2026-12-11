import {
  Dumbbell,
  HeartPulse,
  MessageCircle,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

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

export default function PremiumBenefits() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">
          Premium benefits
        </p>

        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Everything you need to move forward
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          Get more from your wellness journey with exclusive features designed
          to support your progress.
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
  );
}