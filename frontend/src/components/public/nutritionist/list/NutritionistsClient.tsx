
"use client";

import { useState } from "react";

import NutritionistHero from "./NutritionistHero";
import NutritionistStats from "./NutritionistStats";
import NutritionistBrowse from "./NutritionistBrowse";

import { useNutritionistBrowsing } from "@/hooks/user/useNutritionistBrowsing";

export default function NutritionistsClient() {
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const browsing = useNutritionistBrowsing();

  return (
    <div className="min-h-screen bg-slate-50 pb-16 font-sans text-slate-800">
      <NutritionistHero />

      <NutritionistStats stats={browsing.stats} />

      <NutritionistBrowse
        browsing={browsing}
        filterDrawerOpen={filterDrawerOpen}
        setFilterDrawerOpen={setFilterDrawerOpen}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
      />
    </div>
  );
}
