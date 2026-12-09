"use client";

import { useId, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Clock,
  HeartPulse,
  Loader2,
  Ruler,
  Salad,
  StickyNote,
  type LucideIcon,
} from "lucide-react";

import type { CreateProgramHealthDTO } from "@/dtos/user/program-health/create-program-health.dto";
import type { ProgramHealthResponseDTO } from "@/dtos/user/program-health/program-health-response.dto";
import { userProgramHealthService } from "@/services/user/program-health.service";
import {
  programHealthSchema,
  type ProgramHealthFormValues,
} from "@/schemas/user/program-health/program-health.schema";
import {
  ACTIVITY_LEVELS,
  type ActivityLevel,
} from "@/constants/user/health/activity-level.constants";
import {
  DIET_TYPES,
  type DietType,
} from "@/constants/user/health/diet-type.constants";

const isActivityLevel = (value: string): value is ActivityLevel =>
  ACTIVITY_LEVELS.some((level) => level === value);

const isDietType = (value: string): value is DietType =>
  DIET_TYPES.some((diet) => diet === value);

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

const LIST_FIELDS = [
  {
    name: "medicalConditions",
    label: "Medical conditions",
    placeholder: "e.g. Diabetes, PCOS",
  },
  {
    name: "allergies",
    label: "Allergies",
    placeholder: "e.g. Peanuts, seafood",
  },
  {
    name: "dietaryRestrictions",
    label: "Dietary restrictions",
    placeholder: "e.g. No dairy",
  },
  {
    name: "foodPreferences",
    label: "Food preferences",
    placeholder: "e.g. Chicken, fruits",
  },
  {
    name: "dislikedFoods",
    label: "Disliked foods",
    placeholder: "e.g. Broccoli, mushrooms",
  },
] as const;

// Full class names only: Tailwind cannot detect dynamically built classes.
const SECTION_TONES = {
  sky: "bg-sky-100 text-sky-600",
  emerald: "bg-emerald-100 text-emerald-600",
  rose: "bg-rose-100 text-rose-600",
  indigo: "bg-indigo-100 text-indigo-600",
  amber: "bg-amber-100 text-amber-600",
} as const;

type SectionTone = keyof typeof SECTION_TONES;

const INPUT_CLASS =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 aria-invalid:border-rose-400 aria-invalid:focus:border-rose-500 aria-invalid:focus:ring-rose-100 disabled:bg-gray-50 disabled:text-gray-500";

// Blank form state for create mode. These are empty inputs, not business defaults.
const EMPTY_VALUES: ProgramHealthFormValues = {
  heightCm: "",
  currentWeightKg: "",
  targetWeightKg: "",
  activityLevel: "",
  dietType: "",
  medicalConditions: "",
  allergies: "",
  dietaryRestrictions: "",
  foodPreferences: "",
  dislikedFoods: "",
  mealsPerDay: "",
  dailyWaterIntakeLiters: "",
  averageSleepHours: "",
  additionalNotes: "",
};

const splitList = (value: string): string[] => [
  ...new Set(
    value
      .split(/,|\n/)
      .map((item) => item.trim())
      .filter(Boolean),
  ),
];

const listToString = (values?: string[]): string => values?.join(", ") ?? "";

const toText = (value: number | null | undefined): string =>
  value === undefined || value === null ? "" : String(value);

const toOptionalNumber = (value: string): number | undefined =>
  value.trim() === "" ? undefined : Number(value);

const toFormValues = (
  data: ProgramHealthResponseDTO | null | undefined,
): ProgramHealthFormValues =>
  data
    ? {
        heightCm: toText(data.heightCm),
        currentWeightKg: toText(data.currentWeightKg),
        targetWeightKg: toText(data.targetWeightKg),
        activityLevel: data.activityLevel,
        dietType: data.dietType,
        medicalConditions: listToString(data.medicalConditions),
        allergies: listToString(data.allergies),
        dietaryRestrictions: listToString(data.dietaryRestrictions),
        foodPreferences: listToString(data.foodPreferences),
        dislikedFoods: listToString(data.dislikedFoods),
        mealsPerDay: toText(data.mealsPerDay),
        dailyWaterIntakeLiters: toText(data.dailyWaterIntakeLiters),
        averageSleepHours: toText(data.averageSleepHours),
        additionalNotes: data.additionalNotes ?? "",
      }
    : EMPTY_VALUES;

interface FieldControlProps {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby": string | undefined;
}

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: (props: FieldControlProps) => ReactNode;
}

function Field({ label, required, error, children }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
        {required && (
          <span className="text-rose-500" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>

      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}

      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

interface FormSectionProps {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: SectionTone;
  children: ReactNode;
}

function FormSection({
  title,
  description,
  icon: Icon,
  tone,
  children,
}: FormSectionProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-gray-100 bg-gray-50/50 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${SECTION_TONES[tone]}`}
        >
          <Icon size={18} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}

interface ProgramHealthFormProps {
  programId: string;
  initialData?: ProgramHealthResponseDTO | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function ProgramHealthForm({
  programId,
  initialData,
  onSuccess,
  onCancel,
}: ProgramHealthFormProps) {
  const isEditing = Boolean(initialData);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProgramHealthFormValues>({
    resolver: zodResolver(programHealthSchema),
    mode: "onTouched",
    defaultValues: toFormValues(initialData),
  });

  const serverError = errors.root?.serverError?.message;

  const onSubmit = async (values: ProgramHealthFormValues) => {
    if (!isActivityLevel(values.activityLevel)) {
      setError("activityLevel", { message: "Select a valid activity level" });
      return;
    }

    if (!isDietType(values.dietType)) {
      setError("dietType", { message: "Select a valid diet type" });
      return;
    }

    const payload: CreateProgramHealthDTO = {
      heightCm: Number(values.heightCm),
      currentWeightKg: Number(values.currentWeightKg),
      targetWeightKg: toOptionalNumber(values.targetWeightKg),
      activityLevel: values.activityLevel,
      dietType: values.dietType,
      medicalConditions: splitList(values.medicalConditions),
      allergies: splitList(values.allergies),
      dietaryRestrictions: splitList(values.dietaryRestrictions),
      foodPreferences: splitList(values.foodPreferences),
      dislikedFoods: splitList(values.dislikedFoods),
      mealsPerDay: toOptionalNumber(values.mealsPerDay),
      dailyWaterIntakeLiters: toOptionalNumber(values.dailyWaterIntakeLiters),
      averageSleepHours: toOptionalNumber(values.averageSleepHours),
      additionalNotes: values.additionalNotes.trim() || undefined,
    };

    try {
      if (isEditing) {
        await userProgramHealthService.updateProgramHealth(programId, payload);
      } else {
        await userProgramHealthService.createProgramHealth(programId, payload);
      }
    } catch {
      setError("root.serverError", {
        type: "server",
        message: "Couldn't save your health details. Please try again.",
      });
      return;
    }

    onSuccess();
  };

  return (
    <form
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
      noValidate
      aria-busy={isSubmitting}
      className="space-y-6"
    >
      <fieldset disabled={isSubmitting} className="min-w-0 space-y-6">
        <FormSection
          title="Basic measurements"
          description="Tell us about your current body measurements."
          icon={Ruler}
          tone="sky"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <Field
              label="Height (cm)"
              required
              error={errors.heightCm?.message}
            >
              {(props) => (
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 175"
                  className={INPUT_CLASS}
                  {...props}
                  {...register("heightCm")}
                />
              )}
            </Field>

            <Field
              label="Current weight (kg)"
              required
              error={errors.currentWeightKg?.message}
            >
              {(props) => (
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 75"
                  className={INPUT_CLASS}
                  {...props}
                  {...register("currentWeightKg")}
                />
              )}
            </Field>

            <Field
              label="Target weight (kg)"
              error={errors.targetWeightKg?.message}
            >
              {(props) => (
                <input
                  type="number"
                  step="0.1"
                  placeholder="Optional"
                  className={INPUT_CLASS}
                  {...props}
                  {...register("targetWeightKg")}
                />
              )}
            </Field>
          </div>
        </FormSection>

        <FormSection
          title="Lifestyle and diet"
          description="Help your nutritionist understand your daily habits."
          icon={Salad}
          tone="emerald"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Activity level"
              required
              error={errors.activityLevel?.message}
            >
              {(props) => (
                <select
                  className={INPUT_CLASS}
                  {...props}
                  {...register("activityLevel")}
                >
                  <option value="">Select activity level</option>
                  {ACTIVITY_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {ACTIVITY_LABELS[level]}
                    </option>
                  ))}
                </select>
              )}
            </Field>

            <Field label="Diet type" required error={errors.dietType?.message}>
              {(props) => (
                <select
                  className={INPUT_CLASS}
                  {...props}
                  {...register("dietType")}
                >
                  <option value="">Select diet type</option>
                  {DIET_TYPES.map((diet) => (
                    <option key={diet} value={diet}>
                      {DIET_LABELS[diet]}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>
        </FormSection>

        <FormSection
          title="Health and food information"
          description="Separate multiple entries using commas."
          icon={HeartPulse}
          tone="rose"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {LIST_FIELDS.map(({ name, label, placeholder }) => (
              <Field key={name} label={label} error={errors[name]?.message}>
                {(props) => (
                  <input
                    type="text"
                    placeholder={placeholder}
                    className={INPUT_CLASS}
                    {...props}
                    {...register(name)}
                  />
                )}
              </Field>
            ))}
          </div>
        </FormSection>

        <FormSection
          title="Daily routine"
          description="These details help your nutritionist understand your routine."
          icon={Clock}
          tone="indigo"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Meals per day" error={errors.mealsPerDay?.message}>
              {(props) => (
                <input
                  type="number"
                  placeholder="e.g. 3"
                  className={INPUT_CLASS}
                  {...props}
                  {...register("mealsPerDay")}
                />
              )}
            </Field>

            <Field
              label="Water (litres)"
              error={errors.dailyWaterIntakeLiters?.message}
            >
              {(props) => (
                <input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 2.5"
                  className={INPUT_CLASS}
                  {...props}
                  {...register("dailyWaterIntakeLiters")}
                />
              )}
            </Field>

            <Field
              label="Sleep (hours)"
              error={errors.averageSleepHours?.message}
            >
              {(props) => (
                <input
                  type="number"
                  step="0.5"
                  placeholder="e.g. 7"
                  className={INPUT_CLASS}
                  {...props}
                  {...register("averageSleepHours")}
                />
              )}
            </Field>
          </div>
        </FormSection>

        <FormSection
          title="Additional notes"
          description="Anything else your nutritionist should know."
          icon={StickyNote}
          tone="amber"
        >
          <Field label="Notes" error={errors.additionalNotes?.message}>
            {(props) => (
              <textarea
                rows={4}
                placeholder="Share any additional information your nutritionist should know..."
                className={`${INPUT_CLASS} resize-y`}
                {...props}
                {...register("additionalNotes")}
              />
            )}
          </Field>
        </FormSection>
      </fieldset>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          <AlertCircle
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />
          {serverError}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-400 disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isSubmitting || (isEditing && !isDirty)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-200 transition hover:from-emerald-700 hover:to-teal-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting && (
            <Loader2 size={16} className="animate-spin" aria-hidden="true" />
          )}
          {isSubmitting
            ? "Saving..."
            : isEditing
              ? "Update health details"
              : "Submit health details"}
        </button>
      </div>
    </form>
  );
}
