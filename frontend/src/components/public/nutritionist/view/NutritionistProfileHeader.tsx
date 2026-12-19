"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import BreadcrumbHeader from "@/components/ui/nutritionists/BreadcrumbHeader";

interface NutritionistProfileHeaderProps {
  fullName: string;
}

export default function NutritionistProfileHeader({
  fullName,
}: NutritionistProfileHeaderProps) {
  const router = useRouter();

  return (
    <header className="border-b border-slate-200/80 bg-white shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="group mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-emerald-700"
        >
          <ArrowLeft
            size={16}
            className="shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
          />
          Back
        </button>

        <h1 className="mb-1 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">
          Nutritionist Profile
        </h1>

        <BreadcrumbHeader
          title=""
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Get a Coach", href: "/coaching" },
            { label: "Nutritionists", href: "/coaching" },
            { label: fullName },
          ]}
        />
      </div>
    </header>
  );
}
