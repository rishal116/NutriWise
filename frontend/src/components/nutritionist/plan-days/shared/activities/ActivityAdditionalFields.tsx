
"use client";

import { useWatch, type Control, type FieldErrors, type UseFormRegister, type UseFormSetValue } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";

import type {
  CreatePlanDayFormInput,
  CreatePlanDayFormValues,
} from "@/schemas/nutritionist/plan-day/nutritionist-plan-day.schema";

import {
  NEEDS_OPTIONS,
  PLAN_DAY_ERROR_CLASS,
  PLAN_DAY_INPUT_CLASS,
  PLAN_DAY_LABEL_CLASS,
} from "@/constants/nutritionist/plan-day/plan-day-form.constants";

interface ActivityAdditionalFieldsProps {
  control: Control<CreatePlanDayFormInput, unknown, CreatePlanDayFormValues>;
  register: UseFormRegister<CreatePlanDayFormInput>;
  setValue: UseFormSetValue<CreatePlanDayFormInput>;
  errors: FieldErrors<CreatePlanDayFormInput>;
  index: number;
  disabled: boolean;
}

export default function ActivityAdditionalFields({
  control,
  register,
  setValue,
  errors,
  index,
  disabled,
}: ActivityAdditionalFieldsProps) {
  const activityErrors = errors.activities?.[index];

  const valueType = useWatch({
    control,
    name: `activities.${index}.valueType`,
  });

  const options = useWatch({
    control,
    name: `activities.${index}.options`,
  }) ?? [];

  const showOptions =
    valueType !== undefined && NEEDS_OPTIONS.includes(valueType);

  const handleAddOption = () => {
    setValue(
      `activities.${index}.options`,
      [...options, ""],
      {
        shouldDirty: true,
        shouldValidate: true,
      },
    );
  };

  const handleRemoveOption = (optionIndex: number) => {
    setValue(
      `activities.${index}.options`,
      options.filter((_, currentIndex) => currentIndex !== optionIndex),
      {
        shouldDirty: true,
        shouldValidate: true,
      },
    );
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {showOptions && (
        <div className="space-y-3 sm:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <label className={PLAN_DAY_LABEL_CLASS}>
              Answer options
            </label>

            <button
              type="button"
              disabled={disabled}
              onClick={handleAddOption}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={14} />
              Add option
            </button>
          </div>

          {options.map((_, optionIndex) => (
            <div
              key={`${index}-option-${optionIndex}`}
              className="flex items-start gap-2"
            >
              <div className="min-w-0 flex-1">
                <input
                  type="text"
                  maxLength={100}
                  disabled={disabled}
                  {...register(
                    `activities.${index}.options.${optionIndex}`,
                  )}
                  placeholder={`Option ${optionIndex + 1}`}
                  className={PLAN_DAY_INPUT_CLASS}
                />

                {activityErrors?.options?.[optionIndex]?.message && (
                  <p className={PLAN_DAY_ERROR_CLASS}>
                    {activityErrors.options[optionIndex].message}
                  </p>
                )}
              </div>

              <button
                type="button"
                disabled={disabled}
                onClick={() => handleRemoveOption(optionIndex)}
                aria-label={`Remove option ${optionIndex + 1}`}
                className="mt-1 rounded-lg p-2.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}

          {activityErrors?.options?.message && (
            <p className={PLAN_DAY_ERROR_CLASS}>
              {activityErrors.options.message}
            </p>
          )}

          {options.length === 0 && (
            <p className="text-xs text-slate-400">
              Add at least one answer option.
            </p>
          )}
        </div>
      )}

      <div>
        <label
          className={PLAN_DAY_LABEL_CLASS}
          htmlFor={`activity-${index}-scheduledTime`}
        >
          Scheduled time
        </label>

        <input
          id={`activity-${index}-scheduledTime`}
          type="time"
          disabled={disabled}
          {...register(`activities.${index}.scheduledTime`)}
          className={PLAN_DAY_INPUT_CLASS}
        />

        {activityErrors?.scheduledTime && (
          <p className={PLAN_DAY_ERROR_CLASS}>
            {activityErrors.scheduledTime.message}
          </p>
        )}
      </div>

      <div className="flex items-end pb-2">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-600">
          <input
            type="checkbox"
            disabled={disabled}
            {...register(`activities.${index}.isRequired`)}
            className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20"
          />
          Required activity
        </label>
      </div>

      <div>
        <label
          className={PLAN_DAY_LABEL_CLASS}
          htmlFor={`activity-${index}-description`}
        >
          Description (optional)
        </label>

        <textarea
          id={`activity-${index}-description`}
          rows={3}
          maxLength={2000}
          disabled={disabled}
          {...register(`activities.${index}.description`)}
          placeholder="Briefly describe this activity"
          className={PLAN_DAY_INPUT_CLASS}
        />

        {activityErrors?.description && (
          <p className={PLAN_DAY_ERROR_CLASS}>
            {activityErrors.description.message}
          </p>
        )}
      </div>

      <div>
        <label
          className={PLAN_DAY_LABEL_CLASS}
          htmlFor={`activity-${index}-instructions`}
        >
          Instructions (optional)
        </label>

        <textarea
          id={`activity-${index}-instructions`}
          rows={3}
          maxLength={5000}
          disabled={disabled}
          {...register(`activities.${index}.instructions`)}
          placeholder="Steps or guidance to follow"
          className={PLAN_DAY_INPUT_CLASS}
        />

        {activityErrors?.instructions && (
          <p className={PLAN_DAY_ERROR_CLASS}>
            {activityErrors.instructions.message}
          </p>
        )}
      </div>
    </div>
  );
}
