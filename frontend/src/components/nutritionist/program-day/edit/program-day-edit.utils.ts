import type { NutriProgramDayResponseDTO } from "@/dtos/nutritionist/program-day/nutri-program-day-response.dto";
import type { UpdateNutriProgramDayDTO } from "@/dtos/nutritionist/program-day/nutri-program-day-request.dto";

import type {
  ProgramDayActivityFormInput,
  ProgramDayEditFormInput,
  ProgramDayEditFormValues,
} from "./program-day-edit.schema";

export function emptyActivity(): ProgramDayActivityFormInput {
  return {
    category: "" as ProgramDayActivityFormInput["category"],
    title: "",
    description: "",
    instructions: "",
    valueType: "" as ProgramDayActivityFormInput["valueType"],
    targetValue: undefined,
    unit: "",
    estimatedDurationMinutes: undefined,
    scheduledTime: "",
    optionsText: "",
    scaleMin: undefined,
    scaleMax: undefined,
    scaleLabelsText: "",
    isRequired: false,
  };
}

export function mapDayToForm(
  day: NutriProgramDayResponseDTO,
): ProgramDayEditFormInput {
  return {
    title: day.title ?? "",
    objective: day.objective ?? "",
    description: day.description ?? "",
    activities: [...day.activities]
      .sort((first, second) => first.order - second.order)
      .map((activity) => ({
        category: activity.category,
        title: activity.title,
        description: activity.description ?? "",
        instructions: activity.instructions ?? "",
        valueType: activity.valueType,
        targetValue: activity.targetValue,
        unit: activity.unit ?? "",
        estimatedDurationMinutes: activity.estimatedDurationMinutes,
        scheduledTime: activity.scheduledTime ?? "",
        optionsText: activity.options?.join("\n") ?? "",
        scaleMin: activity.scaleConfig?.min,
        scaleMax: activity.scaleConfig?.max,
        scaleLabelsText:
          activity.scaleConfig?.labels
            ?.map((label) => `${label.value}:${label.label}`)
            .join("\n") ?? "",
        isRequired: activity.isRequired,
      })),
  };
}

function parseOptions(value?: string): string[] | undefined {
  const options = (value ?? "")
    .split("\n")
    .map((option) => option.trim())
    .filter(Boolean);

  return options.length > 0 ? options : undefined;
}

function parseScaleLabels(
  value?: string,
): { value: number; label: string }[] | undefined {
  const labels = (value ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separatorIndex = line.indexOf(":");

      return {
        value: Number(line.slice(0, separatorIndex).trim()),
        label: line.slice(separatorIndex + 1).trim(),
      };
    });

  return labels.length > 0 ? labels : undefined;
}

export function mapFormToUpdateDTO(
  values: ProgramDayEditFormValues,
): UpdateNutriProgramDayDTO {
  return {
    title: values.title?.trim() || undefined,
    objective: values.objective?.trim() || undefined,
    description: values.description?.trim() || undefined,
    activities: values.activities.map((activity, index) => {
      const isChoice =
        activity.valueType === "single_choice" ||
        activity.valueType === "multiple_choice";

      const isScale = activity.valueType === "scale";

      return {
        category: activity.category,
        title: activity.title.trim(),
        description: activity.description?.trim() || undefined,
        instructions: activity.instructions?.trim() || undefined,
        valueType: activity.valueType,
        targetValue:
          activity.valueType === "number" || activity.valueType === "duration"
            ? activity.targetValue
            : undefined,
        unit:
          activity.valueType === "number" || activity.valueType === "duration"
            ? activity.unit?.trim() || undefined
            : undefined,
        estimatedDurationMinutes:
          activity.valueType === "boolean" || activity.valueType === "duration"
            ? activity.estimatedDurationMinutes
            : undefined,
        scheduledTime: activity.scheduledTime || undefined,
        options: isChoice ? parseOptions(activity.optionsText) : undefined,
        scaleConfig: isScale
          ? {
              min: activity.scaleMin!,
              max: activity.scaleMax!,
              labels: parseScaleLabels(activity.scaleLabelsText),
            }
          : undefined,
        isRequired: activity.isRequired,
        order: index,
      };
    }),
  };
}
