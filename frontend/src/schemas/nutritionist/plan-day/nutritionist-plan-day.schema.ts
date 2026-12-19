import { z } from "zod";

import { PROGRAM_ACTIVITY_CATEGORIES } from "@/constants/user/program/program-activity-category.constants";
import { ACTIVITY_VALUE_TYPES } from "@/constants/user/program/activity-value-type.constants";
import {
  NEEDS_OPTIONS,
  NEEDS_TARGET_AND_UNIT,
  SUPPORTS_ESTIMATED_DURATION,
} from "@/constants/nutritionist/plan-day/plan-day-form.constants";

const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

const requiredCategory = z
  .enum(PROGRAM_ACTIVITY_CATEGORIES)
  .optional()
  .refine(
    (value): value is (typeof PROGRAM_ACTIVITY_CATEGORIES)[number] =>
      value !== undefined,
    "Select a category",
  );

const requiredValueType = z
  .enum(ACTIVITY_VALUE_TYPES)
  .optional()
  .refine(
    (value): value is (typeof ACTIVITY_VALUE_TYPES)[number] =>
      value !== undefined,
    "Select a response type",
  );

const optionalPositiveNumber = z.preprocess((value: unknown) => {
  if (value === "" || value === undefined || value === null) {
    return undefined;
  }

  return Number(value);
}, z.number().positive("Must be greater than zero").optional());

const optionalPositiveInteger = z.preprocess((value: unknown) => {
  if (value === "" || value === undefined || value === null) {
    return undefined;
  }

  return Number(value);
}, z.number().int("Must be a whole number").positive("Must be greater than zero").optional());

const optionalTime = z.preprocess((value: unknown) => {
  if (value === "" || value === undefined || value === null) {
    return undefined;
  }

  return value;
}, z.string().regex(TIME_REGEX, "Use HH:mm format").optional());

const scaleLabelSchema = z.object({
  value: z.coerce.number().int("Scale label value must be a whole number"),
  label: z.string().trim().min(1, "Label is required").max(50),
});

const scaleConfigSchema = z
  .object({
    min: z.coerce.number().int("Minimum must be a whole number"),
    max: z.coerce.number().int("Maximum must be a whole number"),
    labels: z.array(scaleLabelSchema).optional(),
  })
  .superRefine((config, ctx) => {
    if (config.min >= config.max) {
      ctx.addIssue({
        code: "custom",
        path: ["max"],
        message: "Maximum must be greater than minimum",
      });
    }

    const seenValues = new Set<number>();

    config.labels?.forEach((label, index) => {
      if (label.value < config.min || label.value > config.max) {
        ctx.addIssue({
          code: "custom",
          path: ["labels", index, "value"],
          message: "Label value must be within the scale range",
        });
      }

      if (seenValues.has(label.value)) {
        ctx.addIssue({
          code: "custom",
          path: ["labels", index, "value"],
          message: "Each scale value must be unique",
        });
      }

      seenValues.add(label.value);
    });
  });

const planActivityBaseSchema = z.object({
  category: requiredCategory,
  title: z.string().trim().min(1, "Activity title is required").max(150),
  description: z.string().trim().max(2000).optional(),
  instructions: z.string().trim().max(5000).optional(),
  valueType: requiredValueType,
  targetValue: optionalPositiveNumber,
  unit: z.string().trim().max(30).optional(),
  estimatedDurationMinutes: optionalPositiveInteger,
  scheduledTime: optionalTime,
  options: z
    .array(z.string().trim().min(1, "Option cannot be empty").max(100))
    .optional(),
  scaleConfig: scaleConfigSchema.optional(),
  isRequired: z.boolean(),
  order: z.number().int().min(0),
});

export const planActivitySchema = planActivityBaseSchema.superRefine(
  (activity, ctx) => {
    const { valueType } = activity;

    if (!valueType) {
      return;
    }

    const requiresTargetAndUnit = NEEDS_TARGET_AND_UNIT.some(
      (type) => type === valueType,
    );

    const requiresOptions = NEEDS_OPTIONS.some((type) => type === valueType);

    const supportsEstimatedDuration = SUPPORTS_ESTIMATED_DURATION.some(
      (type) => type === valueType,
    );

    if (valueType === "scale" && !activity.scaleConfig) {
      ctx.addIssue({
        code: "custom",
        path: ["scaleConfig"],
        message: "Scale configuration is required",
      });
    }

    if (valueType !== "scale" && activity.scaleConfig) {
      ctx.addIssue({
        code: "custom",
        path: ["scaleConfig"],
        message: "Scale configuration is only allowed for scale activities",
      });
    }

    if (requiresTargetAndUnit) {
      if (activity.targetValue === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["targetValue"],
          message: "Target value is required",
        });
      }

      if (!activity.unit?.trim()) {
        ctx.addIssue({
          code: "custom",
          path: ["unit"],
          message: "Unit is required",
        });
      }
    }

    if (requiresOptions && !activity.options?.length) {
      ctx.addIssue({
        code: "custom",
        path: ["options"],
        message: "Add at least one option",
      });
    }

    if (
      !supportsEstimatedDuration &&
      activity.estimatedDurationMinutes !== undefined
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["estimatedDurationMinutes"],
        message: "Estimated duration is not supported for this response type",
      });
    }
  },
);

export const createPlanDaySchema = z.object({
  dayNumber: z.preprocess(
    (value) => {
      if (
        value === undefined ||
        value === null ||
        value === "" ||
        (typeof value === "number" && Number.isNaN(value))
      ) {
        return undefined;
      }

      return Number(value);
    },
    z
      .number({
        error: "Please enter a day number.",
      })
      .int("Day number must be a whole number.")
      .positive("Day number must be greater than zero."),
  ),

  title: z
    .string()
    .trim()
    .min(1, "Day title is required")
    .max(120, "Title cannot exceed 120 characters"),

  objective: z
    .string()
    .trim()
    .max(500, "Objective cannot exceed 500 characters")
    .optional(),

  description: z
    .string()
    .trim()
    .min(1, "Day description is required")
    .max(1000, "Description cannot exceed 1000 characters"),

  activities: z
    .array(planActivitySchema)
    .min(1, "Add at least one activity for this day"),
});

export type CreatePlanDayFormInput = z.input<typeof createPlanDaySchema>;

export type CreatePlanDayFormValues = z.output<typeof createPlanDaySchema>;

export type PlanActivityFormInput =
  CreatePlanDayFormInput["activities"][number];
