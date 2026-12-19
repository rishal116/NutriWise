import { z } from "zod";

import { ACTIVITY_VALUE_TYPES } from "@/constants/user/program/activity-value-type.constants";
import { PROGRAM_ACTIVITY_CATEGORIES } from "@/constants/user/program/program-activity-category.constants";

const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

const optionalPositiveNumber = z.preprocess(
  (value) =>
    value === "" || value === undefined || value === null
      ? undefined
      : Number(value),
  z.number().positive("Must be greater than zero").optional(),
);

const optionalPositiveInteger = z.preprocess(
  (value) =>
    value === "" || value === undefined || value === null
      ? undefined
      : Number(value),
  z
    .number()
    .int("Must be a whole number")
    .positive("Must be greater than zero")
    .optional(),
);

const optionalNumber = z.preprocess(
  (value) =>
    value === "" || value === undefined || value === null
      ? undefined
      : Number(value),
  z.number().optional(),
);

const optionalTime = z.preprocess(
  (value) =>
    value === "" || value === undefined || value === null ? undefined : value,
  z.string().regex(TIME_REGEX, "Use HH:mm format").optional(),
);

const activitySchema = z
  .object({
    category: z.enum(PROGRAM_ACTIVITY_CATEGORIES, {
      message: "Select a category",
    }),
    title: z.string().trim().min(1, "Title is required").max(120),
    description: z.string().trim().max(500).optional(),
    instructions: z.string().trim().max(1000).optional(),
    valueType: z.enum(ACTIVITY_VALUE_TYPES, {
      message: "Select a response type",
    }),
    targetValue: optionalPositiveNumber,
    unit: z.string().trim().max(30).optional(),
    estimatedDurationMinutes: optionalPositiveInteger,
    scheduledTime: optionalTime,
    optionsText: z.string().optional(),
    scaleMin: optionalNumber,
    scaleMax: optionalNumber,
    scaleLabelsText: z.string().optional(),
    isRequired: z.boolean(),
  })
  .superRefine((activity, context) => {
    if (
      activity.valueType === "single_choice" ||
      activity.valueType === "multiple_choice"
    ) {
      const options = (activity.optionsText ?? "")
        .split("\n")
        .map((option) => option.trim())
        .filter(Boolean);

      if (options.length === 0) {
        context.addIssue({
          code: "custom",
          path: ["optionsText"],
          message: "Add at least one option",
        });
      }

      if (
        new Set(options.map((option) => option.toLowerCase())).size !==
        options.length
      ) {
        context.addIssue({
          code: "custom",
          path: ["optionsText"],
          message: "Options must be unique",
        });
      }

      if (options.some((option) => option.length > 150)) {
        context.addIssue({
          code: "custom",
          path: ["optionsText"],
          message: "Each option must be 150 characters or fewer",
        });
      }
    }

    if (activity.valueType === "scale") {
      if (activity.scaleMin === undefined) {
        context.addIssue({
          code: "custom",
          path: ["scaleMin"],
          message: "Minimum value is required",
        });
      }

      if (activity.scaleMax === undefined) {
        context.addIssue({
          code: "custom",
          path: ["scaleMax"],
          message: "Maximum value is required",
        });
      }

      if (
        activity.scaleMin !== undefined &&
        activity.scaleMax !== undefined &&
        activity.scaleMin >= activity.scaleMax
      ) {
        context.addIssue({
          code: "custom",
          path: ["scaleMax"],
          message: "Maximum must be greater than minimum",
        });
      }

      const labels = (activity.scaleLabelsText ?? "")
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);

      const parsedLabels = labels.map((line) => {
        const separatorIndex = line.indexOf(":");

        if (separatorIndex === -1) return null;

        const value = Number(line.slice(0, separatorIndex).trim());
        const label = line.slice(separatorIndex + 1).trim();

        if (!Number.isInteger(value) || !label || label.length > 50) {
          return null;
        }

        return { value, label };
      });

      if (parsedLabels.some((label) => label === null)) {
        context.addIssue({
          code: "custom",
          path: ["scaleLabelsText"],
          message: "Use the format 1:Poor, with an integer and label",
        });
      }

      const validLabels = parsedLabels.filter(
        (label): label is { value: number; label: string } => label !== null,
      );

      if (
        new Set(validLabels.map((label) => label.value)).size !==
        validLabels.length
      ) {
        context.addIssue({
          code: "custom",
          path: ["scaleLabelsText"],
          message: "Scale label values must be unique",
        });
      }

      if (
        activity.scaleMin !== undefined &&
        activity.scaleMax !== undefined &&
        validLabels.some(
          (label) =>
            label.value < activity.scaleMin! ||
            label.value > activity.scaleMax!,
        )
      ) {
        context.addIssue({
          code: "custom",
          path: ["scaleLabelsText"],
          message: "Scale labels must be within the minimum and maximum",
        });
      }
    }
  });

export const programDayEditSchema = z.object({
  title: z.string().trim().max(120).optional(),
  objective: z.string().trim().max(500).optional(),
  description: z.string().trim().max(1000).optional(),
  activities: z
    .array(activitySchema)
    .min(1, "A day needs at least one activity"),
});

export type ProgramDayEditFormInput = z.input<typeof programDayEditSchema>;
export type ProgramDayEditFormValues = z.output<typeof programDayEditSchema>;
export type ProgramDayActivityFormInput =
  ProgramDayEditFormInput["activities"][number];
