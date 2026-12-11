import { CheckCircle2, X } from "lucide-react";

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

export default function SubscriptionComparison() {
  return (
    <section
      id="comparison"
      className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 sm:px-8 lg:py-24"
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
  );
}