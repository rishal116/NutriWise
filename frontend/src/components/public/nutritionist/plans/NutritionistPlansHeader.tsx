import { ArrowLeft } from "lucide-react";
import BreadcrumbHeader from "@/components/ui/nutritionists/BreadcrumbHeader";

interface Props {
  username: string;
  nutritionistName: string;
  onBack: () => void;
}

export default function NutritionistPlansHeader({
  username,
  nutritionistName,
  onBack,
}: Props) {
  return (
    <header className="border-b border-slate-200/80 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="group mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-emerald-700"
        >
          <ArrowLeft
            size={16}
            className="transition-transform group-hover:-translate-x-1"
          />
          Back to Profile
        </button>

        <h1 className="mb-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Choose Your Plan
        </h1>

        <p className="mb-4 text-sm text-slate-500 sm:text-base">
          Select a personalised nutrition programme designed for sustainable,
          lasting results.
        </p>

        <BreadcrumbHeader
          title=""
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Get a Coach", href: "/coaching" },
            { label: "Fitness & Nutrition", href: "#" },
            { label: nutritionistName, href: `/coaching/${username}` },
            { label: "Plans" },
          ]}
        />
      </div>
    </header>
  );
}
