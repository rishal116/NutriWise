import {
  Activity,
  Baby,
  Brain,
  HeartPulse,
  Leaf,
  Microscope,
  ShieldCheck,
  Stethoscope,
  Utensils,
  Users,
  Venus,
  Dumbbell,
  ClipboardList,
  Pill,
  Salad,
  X,
  Check,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import type { Specialization } from "@/constants/nutritionist/profile/specialization.constants";

interface SpecializationOption {
  value: Specialization;
  full: string;
  short: string;
  icon: LucideIcon;
}

interface SpecializationGroup {
  title: string;
  options: SpecializationOption[];
}

const SPECIALIZATION_GROUPS: SpecializationGroup[] = [
  {
    title: "General and Preventive",
    options: [
      {
        value: "general_nutrition",
        full: "General Nutrition",
        short: "General",
        icon: Salad,
      },
      {
        value: "clinical_nutrition",
        full: "Clinical Nutrition",
        short: "Clinical",
        icon: Stethoscope,
      },
      {
        value: "preventive_nutrition",
        full: "Preventive Nutrition",
        short: "Preventive",
        icon: ShieldCheck,
      },
      {
        value: "weight_management",
        full: "Weight Management",
        short: "Weight",
        icon: Activity,
      },
    ],
  },
  {
    title: "Clinical and Disease-Specific",
    options: [
      {
        value: "diabetes_nutrition",
        full: "Diabetes Nutrition",
        short: "Diabetes",
        icon: HeartPulse,
      },
      {
        value: "cardiovascular_nutrition",
        full: "Cardiovascular Nutrition",
        short: "Cardiovascular",
        icon: HeartPulse,
      },
      {
        value: "renal_nutrition",
        full: "Renal Nutrition",
        short: "Renal",
        icon: Microscope,
      },
      {
        value: "oncology_nutrition",
        full: "Oncology Nutrition",
        short: "Oncology",
        icon: Stethoscope,
      },
      {
        value: "gastrointestinal_nutrition",
        full: "Gastrointestinal Nutrition",
        short: "Digestive",
        icon: Utensils,
      },
      {
        value: "liver_disease_nutrition",
        full: "Liver Disease Nutrition",
        short: "Liver",
        icon: HeartPulse,
      },
      {
        value: "thyroid_nutrition",
        full: "Thyroid Nutrition",
        short: "Thyroid",
        icon: Microscope,
      },
      {
        value: "metabolic_disorder_nutrition",
        full: "Metabolic Disorder Nutrition",
        short: "Metabolic",
        icon: Activity,
      },
      {
        value: "critical_care_nutrition",
        full: "Critical Care Nutrition",
        short: "Critical Care",
        icon: Stethoscope,
      },
      {
        value: "neurological_nutrition",
        full: "Neurological Nutrition",
        short: "Neurological",
        icon: Brain,
      },
      {
        value: "autoimmune_disease_nutrition",
        full: "Autoimmune Disease Nutrition",
        short: "Autoimmune",
        icon: ShieldCheck,
      },
    ],
  },
  {
    title: "Specialized Clinical Care",
    options: [
      {
        value: "enteral_nutrition",
        full: "Enteral Nutrition",
        short: "Enteral",
        icon: Pill,
      },
      {
        value: "parenteral_nutrition",
        full: "Parenteral Nutrition",
        short: "Parenteral",
        icon: Pill,
      },
      {
        value: "therapeutic_diet_planning",
        full: "Therapeutic Diet Planning",
        short: "Therapeutic Diet",
        icon: ClipboardList,
      },
      {
        value: "food_allergy_and_intolerance_nutrition",
        full: "Food Allergy and Intolerance Nutrition",
        short: "Food Allergy",
        icon: ShieldCheck,
      },
    ],
  },
  {
    title: "Sports and Performance",
    options: [
      {
        value: "sports_nutrition",
        full: "Sports Nutrition",
        short: "Sports",
        icon: Dumbbell,
      },
      {
        value: "exercise_and_performance_nutrition",
        full: "Exercise and Performance Nutrition",
        short: "Performance",
        icon: Activity,
      },
    ],
  },
  {
    title: "Women's Health",
    options: [
      {
        value: "womens_health_nutrition",
        full: "Women's Health Nutrition",
        short: "Women's Health",
        icon: Venus,
      },
      {
        value: "maternal_nutrition",
        full: "Maternal Nutrition",
        short: "Maternal",
        icon: Baby,
      },
      {
        value: "lactation_nutrition",
        full: "Lactation Nutrition",
        short: "Lactation",
        icon: Baby,
      },
      {
        value: "menopause_nutrition",
        full: "Menopause Nutrition",
        short: "Menopause",
        icon: Venus,
      },
      {
        value: "pcos_nutrition",
        full: "PCOS Nutrition",
        short: "PCOS",
        icon: HeartPulse,
      },
      {
        value: "fertility_nutrition",
        full: "Fertility Nutrition",
        short: "Fertility",
        icon: HeartPulse,
      },
    ],
  },
  {
    title: "Pediatric Nutrition",
    options: [
      {
        value: "pediatric_nutrition",
        full: "Pediatric Nutrition",
        short: "Pediatric",
        icon: Baby,
      },
      {
        value: "infant_nutrition",
        full: "Infant Nutrition",
        short: "Infant",
        icon: Baby,
      },
      {
        value: "adolescent_nutrition",
        full: "Adolescent Nutrition",
        short: "Adolescent",
        icon: Users,
      },
    ],
  },
  {
    title: "Geriatric Nutrition",
    options: [
      {
        value: "geriatric_nutrition",
        full: "Geriatric Nutrition",
        short: "Geriatric",
        icon: Users,
      },
    ],
  },
  {
    title: "Digestive Health",
    options: [
      {
        value: "celiac_disease_nutrition",
        full: "Celiac Disease Nutrition",
        short: "Celiac",
        icon: Utensils,
      },
      {
        value: "ibs_nutrition",
        full: "IBS Nutrition",
        short: "IBS",
        icon: Activity,
      },
      {
        value: "ibd_nutrition",
        full: "IBD Nutrition",
        short: "IBD",
        icon: HeartPulse,
      },
    ],
  },
  {
    title: "Behavioral Nutrition",
    options: [
      {
        value: "behavioral_nutrition",
        full: "Behavioral Nutrition",
        short: "Behavioral",
        icon: Brain,
      },
      {
        value: "eating_disorder_nutrition",
        full: "Eating Disorder Nutrition",
        short: "Eating Disorder",
        icon: HeartPulse,
      },
    ],
  },
  {
    title: "Public and Community Health",
    options: [
      {
        value: "public_health_nutrition",
        full: "Public Health Nutrition",
        short: "Public Health",
        icon: ShieldCheck,
      },
      {
        value: "community_nutrition",
        full: "Community Nutrition",
        short: "Community",
        icon: Users,
      },
    ],
  },
  {
    title: "Nutrition Support and Recovery",
    options: [
      {
        value: "malnutrition_management",
        full: "Malnutrition Management",
        short: "Malnutrition",
        icon: HeartPulse,
      },
      {
        value: "postoperative_nutrition",
        full: "Postoperative Nutrition",
        short: "Postoperative",
        icon: Stethoscope,
      },
      {
        value: "illness_recovery_nutrition",
        full: "Illness Recovery Nutrition",
        short: "Recovery",
        icon: Leaf,
      },
    ],
  },
];

interface SidebarProps {
  selected?: Specialization | Specialization[];
  onSelect: (value: Specialization | "") => void;
  onCloseMobile?: () => void;
}

export default function Sidebar({
  selected,
  onSelect,
  onCloseMobile,
}: SidebarProps) {
  const isSelected = (value: Specialization): boolean => {
    if (!selected) return false;
    return Array.isArray(selected)
      ? selected.includes(value)
      : selected === value;
  };

  const hasSelection = Array.isArray(selected)
    ? selected.length > 0
    : Boolean(selected);

  return (
    <aside className="flex h-full min-h-screen w-full flex-col border-r border-slate-200/80 bg-white font-sans shadow-sm lg:sticky lg:top-0 lg:w-72">
      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 p-4 sm:p-5">
        <div className="flex-1">
          <h2 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            Specializations
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Filter coaches by domain
          </p>
        </div>

        {hasSelection && (
          <button
            type="button"
            onClick={() => onSelect("")}
            className="rounded-lg px-2.5 py-1 text-xs font-semibold text-rose-600 transition-colors hover:bg-rose-50 hover:text-rose-700"
          >
            Clear
          </button>
        )}

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="ml-2 rounded-lg p-1.5 text-slate-400 hover:text-slate-600 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-3 sm:p-4">
        {SPECIALIZATION_GROUPS.map((group) => (
          <section key={group.title}>
            <h3 className="mb-2 px-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {group.title}
            </h3>

            <div className="space-y-1">
              {group.options.map((spec) => {
                const selectedState = isSelected(spec.value);
                const Icon = spec.icon;

                return (
                  <button
                    key={spec.value}
                    type="button"
                    title={spec.full}
                    onClick={() => onSelect(selectedState ? "" : spec.value)}
                    aria-pressed={selectedState}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                      selectedState
                        ? "border-emerald-300/80 bg-emerald-50/90 font-semibold text-emerald-900 shadow-sm"
                        : "border-transparent bg-white text-slate-700 hover:border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        selectedState
                          ? "bg-emerald-600 text-white shadow-sm"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon size={16} />
                    </span>

                    <span className="flex-1 truncate text-left text-xs sm:text-sm">
                      {spec.full}
                    </span>

                    {selectedState && (
                      <Check
                        size={16}
                        className="shrink-0 stroke-[2.5] text-emerald-600"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="border-t border-slate-100 bg-slate-50/50 p-4">
        <p className="text-center text-xs text-slate-500">
          {hasSelection ? (
            <span className="font-semibold text-emerald-700">
              Filtered by specialization
            </span>
          ) : (
            "Select a specialization to filter"
          )}
        </p>
      </div>
    </aside>
  );
}
