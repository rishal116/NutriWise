import {
  Activity,
  Ban,
  CalendarDays,
  CheckCircle2,
  Droplets,
  HeartPulse,
  Moon,
  Pencil,
  Ruler,
  Salad,
  Scale,
  ShieldAlert,
  StickyNote,
  Target,
  ThumbsDown,
  ThumbsUp,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

import type { ActivityLevel } from "@/constants/user/health/activity-level.constants";
import type { DietType } from "@/constants/user/health/diet-type.constants";
import type { ProgramHealthResponseDTO } from "@/dtos/user/program-health/program-health-response.dto";

interface ProgramHealthSummaryProps {
  data: ProgramHealthResponseDTO;
  onEdit: () => void;
}

type Tone =
  | "sky"
  | "violet"
  | "emerald"
  | "amber"
  | "lime"
  | "orange"
  | "cyan"
  | "indigo"
  | "rose";

interface ToneClasses {
  tile: string;
  icon: string;
  chip: string;
}

interface Metric {
  label: string;
  value: string | null;
  icon: LucideIcon;
  tone: Tone;
}

interface ListGroup {
  label: string;
  values: string[];
  icon: LucideIcon;
  tone: Tone;
}

const ACTIVITY_LABELS: Record<ActivityLevel, string> = {
  sedentary: "Sedentary",
  lightly_active: "Lightly active",
  moderately_active: "Moderately active",
  active: "Active",
  very_active: "Very active",
};

const DIET_LABELS: Record<DietType, string> = {
  veg: "Vegetarian",
  non_veg: "Non-vegetarian",
  vegan: "Vegan",
  eggetarian: "Eggetarian",
  pescatarian: "Pescatarian",
  keto: "Keto",
  paleo: "Paleo",
  mediterranean: "Mediterranean",
  jain: "Jain",
};

// Full class names only: Tailwind cannot detect dynamically built classes.
const TONES: Record<Tone, ToneClasses> = {
  sky: {
    tile: "border-sky-100 bg-sky-50/60",
    icon: "bg-sky-100 text-sky-600",
    chip: "bg-sky-50 text-sky-700 ring-sky-200",
  },
  violet: {
    tile: "border-violet-100 bg-violet-50/60",
    icon: "bg-violet-100 text-violet-600",
    chip: "bg-violet-50 text-violet-700 ring-violet-200",
  },
  emerald: {
    tile: "border-emerald-100 bg-emerald-50/60",
    icon: "bg-emerald-100 text-emerald-600",
    chip: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  },
  amber: {
    tile: "border-amber-100 bg-amber-50/60",
    icon: "bg-amber-100 text-amber-600",
    chip: "bg-amber-50 text-amber-700 ring-amber-200",
  },
  lime: {
    tile: "border-lime-100 bg-lime-50/60",
    icon: "bg-lime-100 text-lime-600",
    chip: "bg-lime-50 text-lime-700 ring-lime-200",
  },
  orange: {
    tile: "border-orange-100 bg-orange-50/60",
    icon: "bg-orange-100 text-orange-600",
    chip: "bg-orange-50 text-orange-700 ring-orange-200",
  },
  cyan: {
    tile: "border-cyan-100 bg-cyan-50/60",
    icon: "bg-cyan-100 text-cyan-600",
    chip: "bg-cyan-50 text-cyan-700 ring-cyan-200",
  },
  indigo: {
    tile: "border-indigo-100 bg-indigo-50/60",
    icon: "bg-indigo-100 text-indigo-600",
    chip: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  },
  rose: {
    tile: "border-rose-100 bg-rose-50/60",
    icon: "bg-rose-100 text-rose-600",
    chip: "bg-rose-50 text-rose-700 ring-rose-200",
  },
};

function formatMeasure(
  value: number | null | undefined,
  unit: string,
): string | null {
  return value === undefined || value === null ? null : `${value} ${unit}`;
}

export default function ProgramHealthSummary({
  data,
  onEdit,
}: ProgramHealthSummaryProps) {
  const metrics: Metric[] = [
    { label: "Height", value: formatMeasure(data.heightCm, "cm"), icon: Ruler, tone: "sky" },
    { label: "Current weight", value: formatMeasure(data.currentWeightKg, "kg"), icon: Scale, tone: "violet" },
    { label: "Target weight", value: formatMeasure(data.targetWeightKg, "kg"), icon: Target, tone: "emerald" },
    { label: "Activity level", value: ACTIVITY_LABELS[data.activityLevel], icon: Activity, tone: "amber" },
    { label: "Diet type", value: DIET_LABELS[data.dietType], icon: Salad, tone: "lime" },
    { label: "Meals per day", value: formatMeasure(data.mealsPerDay, "meals"), icon: UtensilsCrossed, tone: "orange" },
    { label: "Water intake", value: formatMeasure(data.dailyWaterIntakeLiters, "litres"), icon: Droplets, tone: "cyan" },
    { label: "Sleep", value: formatMeasure(data.averageSleepHours, "hours"), icon: Moon, tone: "indigo" },
  ];

  const groups: ListGroup[] = [
    { label: "Medical conditions", values: data.medicalConditions, icon: HeartPulse, tone: "rose" },
    { label: "Allergies", values: data.allergies, icon: ShieldAlert, tone: "amber" },
    { label: "Dietary restrictions", values: data.dietaryRestrictions, icon: Ban, tone: "orange" },
    { label: "Food preferences", values: data.foodPreferences, icon: ThumbsUp, tone: "emerald" },
    { label: "Disliked foods", values: data.dislikedFoods, icon: ThumbsDown, tone: "violet" },
  ];

  const submittedDate = new Date(data.submittedAt);
  const isDateValid = !Number.isNaN(submittedDate.getTime());
  const formattedDate = isDateValid
    ? submittedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="h-1.5 bg-linear-to-r from-emerald-500 via-sky-500 to-violet-500" />

      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
              <CheckCircle2 size={14} aria-hidden="true" />
              Submitted
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
              <CalendarDays size={14} aria-hidden="true" />
              {formattedDate ? (
                <time dateTime={data.submittedAt}>{formattedDate}</time>
              ) : (
                "Date unavailable"
              )}
            </span>
          </div>

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-emerald-200 transition hover:from-emerald-700 hover:to-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <Pencil size={15} aria-hidden="true" />
            Update details
          </button>
        </div>

        <dl className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(({ label, value, icon: Icon, tone }) => (
            <div
              key={label}
              className={`flex items-center gap-3 rounded-xl border p-4 ${TONES[tone].tile}`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${TONES[tone].icon}`}
              >
                <Icon size={19} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <dt className="text-xs text-gray-500">{label}</dt>
                <dd
                  className={`mt-0.5 truncate text-sm font-semibold ${
                    value === null ? "text-gray-400" : "text-gray-900"
                  }`}
                >
                  {value ?? "Not provided"}
                </dd>
              </div>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map(({ label, values, icon: Icon, tone }) => (
            <section
              key={label}
              className="rounded-xl border border-gray-100 bg-gray-50/50 p-4"
            >
              <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-lg ${TONES[tone].icon}`}
                >
                  <Icon size={15} aria-hidden="true" />
                </span>
                {label}
              </h4>

              {values.length > 0 ? (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {values.map((value, index) => (
                    <li
                      key={`${label}-${value}-${index}`}
                      className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${TONES[tone].chip}`}
                    >
                      {value}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-gray-400">Not provided</p>
              )}
            </section>
          ))}
        </div>

        {data.additionalNotes && (
          <div className="mt-6 flex gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
              <StickyNote size={18} aria-hidden="true" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-800">
                Additional notes
              </h4>
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-6 text-gray-600">
                {data.additionalNotes}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}