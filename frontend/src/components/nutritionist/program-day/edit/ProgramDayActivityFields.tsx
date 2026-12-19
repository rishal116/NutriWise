import type { FieldErrors, UseFormRegister } from "react-hook-form";

import { ACTIVITY_VALUE_TYPES } from "@/constants/user/program/activity-value-type.constants";
import { PROGRAM_ACTIVITY_CATEGORIES } from "@/constants/user/program/program-activity-category.constants";
import type { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "@/constants/user/program/program-activity-category.constants";

import {
  CATEGORY_LABELS,
  VALUE_TYPE_LABELS,
  NEEDS_TARGET_AND_UNIT,
  NEEDS_ESTIMATED_DURATION,
  CHOICE_VALUE_TYPES,
  inputClass,
  labelClass,
  errorClass,
} from "./program-day-edit.constants";

import type { ProgramDayEditFormInput } from "./program-day-edit.schema";

interface ProgramDayActivityFieldsProps {
  index: number;
  register: UseFormRegister<ProgramDayEditFormInput>;
  errors: FieldErrors<ProgramDayEditFormInput>;
  valueType: ActivityValueType;
  onCategoryChange: (category: ProgramActivityCategory) => void;
  onValueTypeChange: (valueType: ActivityValueType) => void;
}

export function ProgramDayActivityFields({
  index,
  register,
  errors,
  valueType,
  onCategoryChange,
  onValueTypeChange,
}: ProgramDayActivityFieldsProps) {
  const activityErrors = errors.activities?.[index];

  const showTargetAndUnit = NEEDS_TARGET_AND_UNIT.includes(valueType);
  const showEstimatedDuration = NEEDS_ESTIMATED_DURATION.includes(valueType);
  const showOptions = CHOICE_VALUE_TYPES.includes(valueType);
  const showScale = valueType === "scale";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor={`activity-${index}-category`}>
            Category
          </label>
          <select
            id={`activity-${index}-category`}
            {...register(`activities.${index}.category`, {
              onChange: (event) =>
                onCategoryChange(event.target.value as ProgramActivityCategory),
            })}
            className={inputClass}
          >
            {PROGRAM_ACTIVITY_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {CATEGORY_LABELS[category]}
              </option>
            ))}
          </select>
          {activityErrors?.category?.message && (
            <p className={errorClass}>{activityErrors.category.message}</p>
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor={`activity-${index}-title`}>
            Title
          </label>
          <input
            id={`activity-${index}-title`}
            type="text"
            maxLength={120}
            placeholder="Enter activity title"
            {...register(`activities.${index}.title`)}
            className={inputClass}
          />
          {activityErrors?.title?.message && (
            <p className={errorClass}>{activityErrors.title.message}</p>
          )}
        </div>

        <div>
          <label
            className={labelClass}
            htmlFor={`activity-${index}-value-type`}
          >
            Response type
          </label>
          <select
            id={`activity-${index}-value-type`}
            {...register(`activities.${index}.valueType`, {
              onChange: (event) =>
                onValueTypeChange(event.target.value as ActivityValueType),
            })}
            className={inputClass}
          >
            {ACTIVITY_VALUE_TYPES.map((type) => (
              <option key={type} value={type}>
                {VALUE_TYPE_LABELS[type]}
              </option>
            ))}
          </select>
          {activityErrors?.valueType?.message && (
            <p className={errorClass}>{activityErrors.valueType.message}</p>
          )}
        </div>

        {showTargetAndUnit && (
          <>
            <div>
              <label
                className={labelClass}
                htmlFor={`activity-${index}-target`}
              >
                Target value
              </label>
              <input
                id={`activity-${index}-target`}
                type="number"
                min="0"
                step="any"
                placeholder="Enter target"
                {...register(`activities.${index}.targetValue`)}
                className={inputClass}
              />
              {activityErrors?.targetValue?.message && (
                <p className={errorClass}>
                  {activityErrors.targetValue.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass} htmlFor={`activity-${index}-unit`}>
                Unit
              </label>
              <input
                id={`activity-${index}-unit`}
                type="text"
                maxLength={30}
                placeholder="mins, ml, reps..."
                {...register(`activities.${index}.unit`)}
                className={inputClass}
              />
              {activityErrors?.unit?.message && (
                <p className={errorClass}>{activityErrors.unit.message}</p>
              )}
            </div>
          </>
        )}

        {showEstimatedDuration && (
          <div>
            <label
              className={labelClass}
              htmlFor={`activity-${index}-estimated-duration`}
            >
              Estimated duration (min)
            </label>
            <input
              id={`activity-${index}-estimated-duration`}
              type="number"
              min="1"
              step="1"
              placeholder="Optional"
              {...register(`activities.${index}.estimatedDurationMinutes`)}
              className={inputClass}
            />
            {activityErrors?.estimatedDurationMinutes?.message && (
              <p className={errorClass}>
                {activityErrors.estimatedDurationMinutes.message}
              </p>
            )}
          </div>
        )}

        <div>
          <label className={labelClass} htmlFor={`activity-${index}-time`}>
            Scheduled time
          </label>
          <input
            id={`activity-${index}-time`}
            type="time"
            {...register(`activities.${index}.scheduledTime`)}
            className={inputClass}
          />
          {activityErrors?.scheduledTime?.message && (
            <p className={errorClass}>{activityErrors.scheduledTime.message}</p>
          )}
        </div>

        <div className="flex items-end pb-1">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <input
              type="checkbox"
              {...register(`activities.${index}.isRequired`)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/20"
            />
            Required activity
          </label>
        </div>
      </div>

      {showOptions && (
        <div>
          <label className={labelClass} htmlFor={`activity-${index}-options`}>
            Options (one per line)
          </label>
          <textarea
            id={`activity-${index}-options`}
            rows={4}
            placeholder={"Option 1\nOption 2\nOption 3"}
            {...register(`activities.${index}.optionsText`)}
            className={inputClass}
          />
          {activityErrors?.optionsText?.message && (
            <p className={errorClass}>{activityErrors.optionsText.message}</p>
          )}
        </div>
      )}

      {showScale && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3">
          <p className={labelClass}>Scale configuration</p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                className={labelClass}
                htmlFor={`activity-${index}-scale-min`}
              >
                Minimum value
              </label>
              <input
                id={`activity-${index}-scale-min`}
                type="number"
                step="1"
                {...register(`activities.${index}.scaleMin`)}
                className={inputClass}
              />
              {activityErrors?.scaleMin?.message && (
                <p className={errorClass}>{activityErrors.scaleMin.message}</p>
              )}
            </div>

            <div>
              <label
                className={labelClass}
                htmlFor={`activity-${index}-scale-max`}
              >
                Maximum value
              </label>
              <input
                id={`activity-${index}-scale-max`}
                type="number"
                step="1"
                {...register(`activities.${index}.scaleMax`)}
                className={inputClass}
              />
              {activityErrors?.scaleMax?.message && (
                <p className={errorClass}>{activityErrors.scaleMax.message}</p>
              )}
            </div>
          </div>

          <div>
            <label
              className={labelClass}
              htmlFor={`activity-${index}-scale-labels`}
            >
              Scale labels (value:label, one per line)
            </label>
            <textarea
              id={`activity-${index}-scale-labels`}
              rows={3}
              placeholder={"1:Poor\n2:Average\n3:Good"}
              {...register(`activities.${index}.scaleLabelsText`)}
              className={inputClass}
            />
            {activityErrors?.scaleLabelsText?.message && (
              <p className={errorClass}>
                {activityErrors.scaleLabelsText.message}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label
            className={labelClass}
            htmlFor={`activity-${index}-description`}
          >
            Description (optional)
          </label>
          <textarea
            id={`activity-${index}-description`}
            rows={2}
            maxLength={500}
            placeholder="Describe this activity"
            {...register(`activities.${index}.description`)}
            className={inputClass}
          />
          {activityErrors?.description?.message && (
            <p className={errorClass}>{activityErrors.description.message}</p>
          )}
        </div>

        <div>
          <label
            className={labelClass}
            htmlFor={`activity-${index}-instructions`}
          >
            Instructions (optional)
          </label>
          <textarea
            id={`activity-${index}-instructions`}
            rows={2}
            maxLength={1000}
            placeholder="Provide instructions"
            {...register(`activities.${index}.instructions`)}
            className={inputClass}
          />
          {activityErrors?.instructions?.message && (
            <p className={errorClass}>{activityErrors.instructions.message}</p>
          )}
        </div>
      </div>
    </div>
  );
}
