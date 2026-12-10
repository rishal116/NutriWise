
"use client";

import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

export default function NutritionistHero() {
  const scrollToGrid = () => {
    document
      .getElementById("coaches-grid-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-emerald-950 px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-overlay">
        <Image
          src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=80"
          alt="Healthy food and nutrition"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 z-0 bg-gradient-to-r from-emerald-950 via-emerald-900/90 to-emerald-950/80" />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 text-center md:flex-row sm:text-left">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-800/60 px-3.5 py-1 text-xs font-semibold text-emerald-200 shadow-xs backdrop-blur-md">
            <Sparkles size={14} className="text-emerald-400" />
            NutriWise Personalized Coaching
          </div>

          <h1 className="mb-4 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Transform Your Health With Accredited 1-on-1 Nutritionists
          </h1>

          <p className="mb-6 max-w-xl text-sm font-normal text-emerald-100/90 sm:text-base">
            Partner with certified dietitians and clinical specialists to
            build tailored meal plans, manage chronic conditions, and reach
            your wellness goals.
          </p>

          <button
            type="button"
            onClick={scrollToGrid}
            className="inline-flex -translate-y-0 items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-xs font-bold text-emerald-950 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-400 sm:text-sm"
          >
            <span>Find Your Coach Now</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
