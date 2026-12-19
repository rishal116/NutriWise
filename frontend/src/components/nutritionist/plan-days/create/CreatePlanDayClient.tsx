"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import type { FieldErrors, SubmitErrorHandler } from "react-hook-form";
import {
  PROGRAM_ACTIVITY_CATEGORIES,
  type ProgramActivityCategory,
} from "@/constants/user/program/program-activity-category.constants";

import { CATEGORY_LABELS } from "@/constants/nutritionist/plan-day/plan-day-form.constants";
import { nutritionistPlanDayService } from "@/services/nutritionist/nutri-plan-day.service";

import type { CreateNutritionistPlanDayDTO } from "@/dtos/nutritionist/plan-day/nutri-plan-day-request.dto";
import type { GenerateNutritionistPlanDayDTO } from "@/dtos/nutritionist/plan-day/nutri-plan-day-generation.dto";
import type { PlanDto } from "@/dtos/nutritionist/plan/plan.dto";

import type { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";

import {
  createPlanDaySchema,
  type CreatePlanDayFormInput,
  type CreatePlanDayFormValues,
} from "@/schemas/nutritionist/plan-day/nutritionist-plan-day.schema";

import {
  NEEDS_TARGET_AND_UNIT,
  SUPPORTS_ESTIMATED_DURATION,
} from "@/constants/nutritionist/plan-day/plan-day-form.constants";

import { getErrorMessage } from "@/utils/getErrorMessage";

import CreatePlanDayHeader from "./CreatePlanDayHeader";
import PlanDayForm from "../shared/form/PlanDayForm";
import CreatePlanDayActions from "./CreatePlanDayActions";

interface CreatePlanDayClientProps {
  planId: string;
}

interface NormalizedGeneratedActivity {
  category: ProgramActivityCategory;
  title: string;
  description: string;
  instructions: string;
  valueType: ActivityValueType;
  targetValue: number | undefined;
  unit: string;
  estimatedDurationMinutes: number | undefined;
  scheduledTime: string;
  options: string[];
  scaleConfig:
    | {
        min: number;
        max: number;
        labels?: {
          value: number;
          label: string;
        }[];
      }
    | undefined;
  isRequired: boolean;
  order: number;
}

interface NormalizedGeneratedDay {
  dayNumber: number;
  title: string;
  objective: string;
  description: string;
  activities: NormalizedGeneratedActivity[];
}

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const getString = (value: unknown): string =>
  typeof value === "string" ? value : "";

const getOptionalNumber = (value: unknown): number | undefined => {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return undefined;
  }

  return value;
};

const getPositiveInteger = (value: unknown): number | undefined => {
  const number = getOptionalNumber(value);

  return number !== undefined && Number.isInteger(number) && number > 0
    ? number
    : undefined;
};

const unwrapGeneratedResponse = (response: unknown): unknown => {
  let current = response;

  for (let depth = 0; depth < 5; depth += 1) {
    if (!isRecord(current)) {
      break;
    }

    if (
      typeof current.title === "string" &&
      Array.isArray(current.activities)
    ) {
      return current;
    }

    const nested =
      current.data ?? current.result ?? current.generatedDay ?? current.planDay;

    if (nested === undefined || nested === current) {
      break;
    }

    current = nested;
  }

  return current;
};

const normalizeScaleConfig = (
  value: unknown,
): NormalizedGeneratedActivity["scaleConfig"] => {
  if (!isRecord(value)) {
    return undefined;
  }

  const min = getOptionalNumber(value.min);
  const max = getOptionalNumber(value.max);

  if (
    min === undefined ||
    max === undefined ||
    !Number.isInteger(min) ||
    !Number.isInteger(max) ||
    min >= max
  ) {
    return undefined;
  }

  const labels = Array.isArray(value.labels)
    ? value.labels.flatMap((item) => {
        if (!isRecord(item)) {
          return [];
        }

        const labelValue = getOptionalNumber(item.value);
        const label = getString(item.label).trim();

        if (
          labelValue === undefined ||
          !Number.isInteger(labelValue) ||
          labelValue < min ||
          labelValue > max ||
          !label
        ) {
          return [];
        }

        return [{ value: labelValue, label }];
      })
    : undefined;

  const uniqueLabels = labels?.filter(
    (label, index, array) =>
      array.findIndex((item) => item.value === label.value) === index,
  );

  return {
    min,
    max,
    ...(uniqueLabels?.length ? { labels: uniqueLabels } : {}),
  };
};

const normalizeCategory = (value: unknown): ProgramActivityCategory => {
  if (typeof value !== "string") {
    throw new Error("Generated activity has an invalid category.");
  }

  const normalizedValue = value.trim().toLowerCase();

  const category = PROGRAM_ACTIVITY_CATEGORIES.find(
    (item) =>
      item === normalizedValue ||
      CATEGORY_LABELS[item].toLowerCase() === normalizedValue,
  );

  if (!category) {
    throw new Error(`Unsupported activity category: ${value}`);
  }

  return category;
};

const normalizeGeneratedActivity = (
  value: unknown,
  index: number,
): NormalizedGeneratedActivity => {
  if (!isRecord(value)) {
    throw new Error(`Generated activity ${index + 1} is invalid.`);
  }

  if (typeof value.valueType !== "string") {
    throw new Error(
      `Generated activity ${index + 1} is missing its response type.`,
    );
  }

  const valueType = value.valueType as ActivityValueType;
  const category = normalizeCategory(value.category);

  const options = Array.isArray(value.options)
    ? value.options
        .filter((option): option is string => typeof option === "string")
        .map((option) => option.trim())
        .filter(Boolean)
    : [];

  const supportsEstimatedDuration = SUPPORTS_ESTIMATED_DURATION.some(
    (type) => type === valueType,
  );

  const requiresTargetAndUnit = NEEDS_TARGET_AND_UNIT.some(
    (type) => type === valueType,
  );

  const scaleConfig =
    valueType === "scale" ? normalizeScaleConfig(value.scaleConfig) : undefined;

  if (valueType === "scale" && !scaleConfig) {
    throw new Error(
      `Generated activity ${index + 1} has an invalid scale configuration.`,
    );
  }

  return {
    category,
    title: getString(value.title),
    description: getString(value.description),
    instructions: getString(value.instructions),
    valueType,
    targetValue: requiresTargetAndUnit
      ? getOptionalNumber(value.targetValue)
      : undefined,
    unit: requiresTargetAndUnit ? getString(value.unit) : "",
    estimatedDurationMinutes: supportsEstimatedDuration
      ? getPositiveInteger(value.estimatedDurationMinutes)
      : undefined,
    scheduledTime: getString(value.scheduledTime),
    options,
    scaleConfig,
    isRequired: typeof value.isRequired === "boolean" ? value.isRequired : true,
    order: index,
  };
};

const normalizeGeneratedDay = (
  response: unknown,
  fallbackDayNumber: number,
): NormalizedGeneratedDay => {
  const generated = unwrapGeneratedResponse(response);

  if (!isRecord(generated)) {
    throw new Error("The AI returned an invalid plan-day response.");
  }

  if (!Array.isArray(generated.activities)) {
    throw new Error("The AI response does not contain an activities array.");
  }

  if (generated.activities.length === 0) {
    throw new Error("The AI did not generate any activities.");
  }

  const activities = generated.activities.map(normalizeGeneratedActivity);

  const dayNumber =
    getPositiveInteger(generated.dayNumber) ?? fallbackDayNumber;

  const title = getString(generated.title).trim();
  const description = getString(generated.description).trim();

  if (!title) {
    throw new Error("The AI generated an empty day title.");
  }

  if (!description) {
    throw new Error("The AI generated an empty day description.");
  }

  return {
    dayNumber,
    title,
    objective: getString(generated.objective),
    description,
    activities,
  };
};

export default function CreatePlanDayClient({
  planId,
}: CreatePlanDayClientProps) {
  const router = useRouter();

  const [durationDays, setDurationDays] = useState<number | null>(null);
  const [aiInstructions, setAiInstructions] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    try {
      const storedPlan = localStorage.getItem(`nutritionist_plan_${planId}`);

      if (!storedPlan) {
        setDurationDays(null);
        return;
      }

      const plan = JSON.parse(storedPlan) as PlanDto;

      setDurationDays(
        Number.isInteger(plan.durationDays) && plan.durationDays > 0
          ? plan.durationDays
          : null,
      );
    } catch {
      setDurationDays(null);
    }
  }, [planId]);

  const {
    register,
    control,
    watch,
    setValue,
    reset,
    clearErrors,
    trigger,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreatePlanDayFormInput, unknown, CreatePlanDayFormValues>({
    resolver: zodResolver(createPlanDaySchema),
    shouldUnregister: false,
    defaultValues: {
      dayNumber: undefined,
      title: "",
      objective: "",
      description: "",
      activities: [],
    },
  });

  const fieldArray = useFieldArray({
    control,
    name: "activities",
  });

  const watchedDayNumber = watch("dayNumber");

  const selectedDayNumber =
    typeof watchedDayNumber === "number"
      ? watchedDayNumber
      : Number(watchedDayNumber);

  const goBack = useCallback(() => {
    router.push(`/nutritionist/plans/${planId}/days`);
  }, [planId, router]);

  const applyValueTypeChange = useCallback(
    (index: number, valueType: ActivityValueType) => {
      const requiresTargetAndUnit = NEEDS_TARGET_AND_UNIT.some(
        (type) => type === valueType,
      );

      const supportsEstimatedDuration = SUPPORTS_ESTIMATED_DURATION.some(
        (type) => type === valueType,
      );

      if (!requiresTargetAndUnit) {
        setValue(`activities.${index}.targetValue`, undefined, {
          shouldDirty: true,
        });

        setValue(`activities.${index}.unit`, "", {
          shouldDirty: true,
        });
      }

      if (!supportsEstimatedDuration) {
        setValue(`activities.${index}.estimatedDurationMinutes`, undefined, {
          shouldDirty: true,
          shouldValidate: true,
        });
      }

      if (valueType !== "scale") {
        setValue(`activities.${index}.scaleConfig`, undefined, {
          shouldDirty: true,
          shouldValidate: true,
        });
      }
    },
    [setValue],
  );

  const applyCategoryChange = useCallback(
    (index: number, category: ProgramActivityCategory) => {
      setValue(`activities.${index}.category`, category, {
        shouldDirty: true,
        shouldValidate: true,
      });
    },
    [setValue],
  );

  const generatePlanDay = async () => {
    if (!Number.isInteger(selectedDayNumber) || selectedDayNumber < 1) {
      toast.error("Please select a valid day number before generating.");
      return;
    }

    if (durationDays !== null && selectedDayNumber > durationDays) {
      toast.error(`Day number cannot exceed ${durationDays}.`);
      return;
    }

    try {
      setIsGenerating(true);

      const payload: GenerateNutritionistPlanDayDTO = {
        dayNumber: selectedDayNumber,
        instructions: aiInstructions.trim() || undefined,
      };

      const response: unknown =
        await nutritionistPlanDayService.generatePlanDay(planId, payload);

      const generatedDay = normalizeGeneratedDay(response, selectedDayNumber);

      if (durationDays !== null && generatedDay.dayNumber > durationDays) {
        throw new Error(`Generated day number cannot exceed ${durationDays}.`);
      }

      const formValues: CreatePlanDayFormInput = {
        dayNumber: generatedDay.dayNumber,
        title: generatedDay.title,
        objective: generatedDay.objective,
        description: generatedDay.description,
        activities: generatedDay.activities,
      };

      reset(formValues);
      clearErrors();

      const isValid = await trigger();

      if (!isValid) {
        console.error("AI-generated form validation errors:", errors);
      }

      toast.success(
        `Generated ${generatedDay.activities.length} activities successfully. Review them before saving.`,
      );
    } catch (error: unknown) {
      console.error("Plan day generation failed:", error);

      toast.error(
        getErrorMessage(error) ||
          (error instanceof Error
            ? error.message
            : "Couldn't generate this plan day. Please try again."),
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = async (values: CreatePlanDayFormValues) => {
    try {
      const activities = values.activities.map((activity, index) => {
        if (!activity.category || !activity.valueType) {
          throw new Error(
            `Please select a category and response type for activity ${index + 1}.`,
          );
        }

        const { valueType } = activity;

        const showTargetAndUnit = NEEDS_TARGET_AND_UNIT.some(
          (type) => type === valueType,
        );

        const showEstimatedDuration = SUPPORTS_ESTIMATED_DURATION.some(
          (type) => type === valueType,
        );

        const options = Array.isArray(activity.options)
          ? activity.options
              .filter((option): option is string => typeof option === "string")
              .map((option) => option.trim())
              .filter(Boolean)
          : [];

        return {
          category: activity.category,
          title: activity.title.trim(),
          description: activity.description?.trim() || undefined,
          instructions: activity.instructions?.trim() || undefined,
          valueType,
          targetValue: showTargetAndUnit ? activity.targetValue : undefined,
          unit: showTargetAndUnit
            ? activity.unit?.trim() || undefined
            : undefined,
          estimatedDurationMinutes: showEstimatedDuration
            ? activity.estimatedDurationMinutes
            : undefined,
          scheduledTime: activity.scheduledTime || undefined,
          options: options.length > 0 ? options : undefined,
          scaleConfig: valueType === "scale" ? activity.scaleConfig : undefined,
          isRequired: activity.isRequired,
          order: index,
        };
      });

      const payload: CreateNutritionistPlanDayDTO = {
        dayNumber: values.dayNumber,
        title: values.title.trim(),
        objective: values.objective?.trim() || undefined,
        description: values.description.trim(),
        activities,
      };

      await nutritionistPlanDayService.createPlanDay(planId, payload);

      toast.success(`Day ${values.dayNumber} created successfully.`);
      router.push(`/nutritionist/plans/${planId}/days`);
    } catch (error: unknown) {
      console.error("Create plan day failed:", error);

      toast.error(
        getErrorMessage(error) ||
          (error instanceof Error
            ? error.message
            : "Couldn't create this plan day. Please try again."),
      );
    }
  };

  const onInvalid: SubmitErrorHandler<CreatePlanDayFormInput> = (
    formErrors: FieldErrors<CreatePlanDayFormInput>,
  ) => {
    console.error("Create Plan Day validation errors:", formErrors);

    const getFirstError = (
      errors: Record<string, unknown>,
      parent = "",
    ): string | null => {
      for (const [key, value] of Object.entries(errors)) {
        if (!isRecord(value)) {
          continue;
        }

        const fieldPath = parent ? `${parent}.${key}` : key;

        if (typeof value.message === "string") {
          return `${fieldPath}: ${value.message}`;
        }

        const nestedError = getFirstError(value, fieldPath);

        if (nestedError) {
          return nestedError;
        }
      }

      return null;
    };

    const firstError = getFirstError(formErrors as Record<string, unknown>);

    toast.error(
      firstError
        ? `Please check ${firstError}`
        : "Please check the form for invalid fields.",
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <CreatePlanDayHeader planId={planId} />

        <section className="space-y-4 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Sparkles size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Generate plan day with AI
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Generate a complete day with activities based on your plan. You
                can review and edit everything before saving.
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="ai-instructions"
              className="text-sm font-medium text-slate-700"
            >
              Additional instructions
              <span className="ml-1 font-normal text-slate-400">
                (Optional)
              </span>
            </label>

            <textarea
              id="ai-instructions"
              value={aiInstructions}
              onChange={(event) => setAiInstructions(event.target.value)}
              placeholder="Example: Focus on hydration, balanced meals, and light physical activities."
              maxLength={2000}
              rows={3}
              disabled={isGenerating || isSubmitting}
              className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:cursor-not-allowed disabled:bg-slate-50"
            />

            <p className="text-right text-xs text-slate-400">
              {aiInstructions.length}/2000
            </p>
          </div>

          <button
            type="button"
            onClick={generatePlanDay}
            disabled={isGenerating || isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            <Sparkles size={17} />
            {isGenerating ? "Generating plan day..." : "Generate with AI"}
          </button>
        </section>

        <PlanDayForm
          control={control}
          register={register}
          setValue={setValue}
          watch={watch}
          errors={errors}
          fieldArray={fieldArray}
          submitting={isSubmitting || isGenerating}
          showDayNumber
          durationDays={durationDays}
          onCategoryChange={applyCategoryChange}
          onValueTypeChange={applyValueTypeChange}
          onSubmit={handleSubmit(onSubmit, onInvalid)}
          actions={
            <CreatePlanDayActions
              submitting={isSubmitting || isGenerating}
              onCancel={goBack}
            />
          }
        />
      </div>
    </div>
  );
}
