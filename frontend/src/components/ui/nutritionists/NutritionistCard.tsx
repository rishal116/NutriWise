
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  ShieldCheck,
  Award,
  Sparkles,
  User,
  ArrowRight,
} from "lucide-react";

import type { NutritionistCardDTO } from "@/dtos/user/nutri-browsing/nutri-card.dto";
import type { CoachLevel } from "@/constants/nutritionist/profile/coach-level.constants";
import type { Specialization } from "@/constants/nutritionist/profile/specialization.constants";

interface NutritionistCardProps {
  item: NutritionistCardDTO;
}

const COACH_LEVEL_CONFIG: Record<
  CoachLevel,
  {
    label: string;
    bg: string;
    text: string;
    border: string;
    icon: typeof Award;
  }
> = {
  beginner: {
    label: "Beginner",
    bg: "bg-slate-100",
    text: "text-slate-700",
    border: "border-slate-200",
    icon: User,
  },
  verified: {
    label: "Verified",
    bg: "bg-sky-50",
    text: "text-sky-700",
    border: "border-sky-200",
    icon: ShieldCheck,
  },
  expert: {
    label: "Expert",
    bg: "bg-emerald-50",
    text: "text-emerald-800",
    border: "border-emerald-200",
    icon: Award,
  },
  top_coach: {
    label: "Top Coach",
    bg: "bg-amber-50",
    text: "text-amber-800",
    border: "border-amber-200",
    icon: Sparkles,
  },
};

const FORMATTED_SPEC_LABELS: Record<Specialization, string> = {
  general_nutrition: "General Nutrition",
  clinical_nutrition: "Clinical Nutrition",
  preventive_nutrition: "Preventive Care",
  weight_management: "Weight Management",

  diabetes_nutrition: "Diabetes Care",
  cardiovascular_nutrition: "Cardiovascular Care",
  renal_nutrition: "Renal Care",
  oncology_nutrition: "Oncology Care",
  gastrointestinal_nutrition: "Digestive Health",
  liver_disease_nutrition: "Liver Health",
  thyroid_nutrition: "Thyroid Care",
  metabolic_disorder_nutrition: "Metabolic Health",
  critical_care_nutrition: "Critical Care",
  neurological_nutrition: "Neurological Care",
  autoimmune_disease_nutrition: "Autoimmune Care",

  enteral_nutrition: "Enteral Nutrition",
  parenteral_nutrition: "Parenteral Nutrition",
  therapeutic_diet_planning: "Therapeutic Diets",
  food_allergy_and_intolerance_nutrition: "Food Intolerance",

  sports_nutrition: "Sports Nutrition",
  exercise_and_performance_nutrition: "Performance Nutrition",

  womens_health_nutrition: "Women's Health",
  maternal_nutrition: "Maternal Nutrition",
  lactation_nutrition: "Lactation Care",
  menopause_nutrition: "Menopause Care",
  pcos_nutrition: "PCOS Care",
  fertility_nutrition: "Fertility Nutrition",

  pediatric_nutrition: "Pediatric Nutrition",
  infant_nutrition: "Infant Nutrition",
  adolescent_nutrition: "Adolescent Nutrition",

  geriatric_nutrition: "Geriatric Nutrition",

  celiac_disease_nutrition: "Celiac Care",
  ibs_nutrition: "IBS Care",
  ibd_nutrition: "IBD Care",

  behavioral_nutrition: "Behavioral Nutrition",
  eating_disorder_nutrition: "Eating Disorder Care",

  public_health_nutrition: "Public Health",
  community_nutrition: "Community Nutrition",

  malnutrition_management: "Malnutrition Care",
  postoperative_nutrition: "Postoperative Care",
  illness_recovery_nutrition: "Recovery Nutrition",
};

export default function NutritionistCard({
  item,
}: NutritionistCardProps) {
  const specializations = item.specializations ?? [];
  const visibleSpecs = specializations.slice(0, 2);
  const hiddenCount = Math.max(0, specializations.length - visibleSpecs.length);

  const coachConfig =
    COACH_LEVEL_CONFIG[item.coachLevel] ?? COACH_LEVEL_CONFIG.beginner;

  const CoachIcon = coachConfig.icon;

  const formattedRating = Number(item.rating ?? 0).toFixed(1);
  const hasReviews = (item.totalReviews ?? 0) > 0;

  return (
    <Link
      href={`/coaching/${item.username}`}
      aria-label={`View ${item.fullName}'s profile`}
      className="group relative aspect-square w-full flex flex-col justify-between items-center rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs hover:border-emerald-300 hover:shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 text-center overflow-hidden"
    >
      {/* Profile Image */}
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-4 ring-emerald-500/10 group-hover:ring-emerald-500/30 transition-all bg-slate-100 shadow-xs mb-2">
        {item.profileImage ? (
          <Image
            src={item.profileImage}
            alt={`${item.fullName}'s profile`}
            fill
            sizes="80px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-emerald-700 text-xl font-bold text-white">
            {item.fullName?.charAt(0).toUpperCase() || "N"}
          </div>
        )}
      </div>

      {/* Nutritionist Details */}
      <div className="my-auto flex w-full flex-col items-center gap-1">
        <h3 className="px-1 text-base font-bold leading-tight text-slate-900 line-clamp-1 transition-colors group-hover:text-emerald-700">
          {item.fullName}
        </h3>

        {/* Coach Level */}
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${coachConfig.bg} ${coachConfig.text} ${coachConfig.border}`}
        >
          <CoachIcon size={11} />
          {coachConfig.label}
        </span>

        {/* Rating and Experience */}
        <div className="mt-0.5 flex items-center justify-center gap-2 text-xs text-slate-500">
          {hasReviews ? (
            <div className="flex items-center gap-1 rounded-md border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-900">
              <Star
                size={11}
                className="fill-amber-400 text-amber-400"
              />
              <span>{formattedRating}</span>
              <span className="text-[10px] font-normal text-amber-700">
                ({item.totalReviews})
              </span>
            </div>
          ) : (
            <span className="text-[11px] font-medium text-slate-400">
              New Coach
            </span>
          )}

          <span className="text-slate-300">•</span>

          <span className="text-[11px] font-medium text-slate-600">
            {item.totalExperienceYears ?? 0}{" "}
            {item.totalExperienceYears === 1 ? "yr" : "yrs"} exp
          </span>
        </div>

        {/* Specialization Tags */}
        {visibleSpecs.length > 0 && (
          <div className="mt-1 flex flex-wrap justify-center gap-1">
            {visibleSpecs.map((spec) => (
              <span
                key={spec}
                className="inline-block rounded border border-emerald-100 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800"
              >
                {FORMATTED_SPEC_LABELS[spec]}
              </span>
            ))}

            {hiddenCount > 0 && (
              <span className="inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600">
                +{hiddenCount}
              </span>
            )}
          </div>
        )}
      </div>

      {/* View Profile CTA */}
      <div className="mt-auto w-full border-t border-slate-100 pt-2">
        <div className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-all duration-200 group-hover:bg-emerald-700 group-hover:text-white">
          <span>View Profile</span>
          <ArrowRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </div>
      </div>
    </Link>
  );
}
