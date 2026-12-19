import { Camera, X } from "lucide-react";

import type { UserProgramDayActivityResponseDTO } from "@/dtos/user/program-day/user-program-day-details.dto";

export interface ActivityValueInputProps {
  activity: UserProgramDayActivityResponseDTO;
  booleanDraft: boolean | undefined;
  onBooleanChange: (value: boolean) => void;
  numberDraft: number | undefined;
  onNumberChange: (value: number | undefined) => void;
  durationDraft: number | undefined;
  onDurationChange: (value: number | undefined) => void;
  textDraft: string;
  onTextChange: (value: string) => void;
  evidenceDraft: string[];
  onOpenUploader: () => void;
  onRemoveEvidence: (url: string) => void;
  singleChoiceDraft: string;
  onSingleChoiceChange: (value: string) => void;
  multipleChoiceDraft: string[];
  onMultipleChoiceChange: (value: string[]) => void;
  scaleDraft: number | undefined;
  onScaleChange: (value: number | undefined) => void;
  timeDraft: string;
  onTimeChange: (value: string) => void;
  dateDraft: string;
  onDateChange: (value: string) => void;
}

const inputClassName =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700 focus:border-emerald-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20";

const labelClassName =
  "text-[10px] font-semibold uppercase tracking-wider text-slate-500";

export default function ActivityValueInput({
  activity,
  booleanDraft,
  onBooleanChange,
  numberDraft,
  onNumberChange,
  durationDraft,
  onDurationChange,
  textDraft,
  onTextChange,
  evidenceDraft,
  onOpenUploader,
  onRemoveEvidence,
  singleChoiceDraft,
  onSingleChoiceChange,
  multipleChoiceDraft,
  onMultipleChoiceChange,
  scaleDraft,
  onScaleChange,
  timeDraft,
  onTimeChange,
  dateDraft,
  onDateChange,
}: ActivityValueInputProps) {
  switch (activity.valueType) {
    case "boolean":
      return (
        <div>
          <label className={labelClassName}>
            Did you complete this activity?
          </label>

          <div className="mt-2 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onBooleanChange(true)}
              aria-pressed={booleanDraft === true}
              className={`rounded-xl border px-4 py-3 text-xs font-semibold transition-colors ${
                booleanDraft === true
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
              }`}
            >
              Yes
            </button>

            <button
              type="button"
              onClick={() => onBooleanChange(false)}
              aria-pressed={booleanDraft === false}
              className={`rounded-xl border px-4 py-3 text-xs font-semibold transition-colors ${
                booleanDraft === false
                  ? "border-rose-400 bg-rose-50 text-rose-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-rose-300"
              }`}
            >
              No
            </button>
          </div>
        </div>
      );

    case "number":
      return (
        <div>
          <label className={labelClassName}>
            Recorded value {activity.unit ? `(${activity.unit})` : ""}
          </label>
          <input
            type="number"
            value={numberDraft ?? ""}
            onChange={(event) =>
              onNumberChange(
                event.target.value === ""
                  ? undefined
                  : Number(event.target.value),
              )
            }
            className={inputClassName}
            placeholder={
              activity.targetValue !== undefined
                ? `Target: ${activity.targetValue}`
                : "Enter value"
            }
          />
        </div>
      );

    case "duration":
      return (
        <div>
          <label className={labelClassName}>Duration (minutes)</label>
          <input
            type="number"
            min={0}
            value={durationDraft ?? ""}
            onChange={(event) =>
              onDurationChange(
                event.target.value === ""
                  ? undefined
                  : Number(event.target.value),
              )
            }
            className={inputClassName}
            placeholder={
              activity.estimatedDurationMinutes !== undefined
                ? `Est: ${activity.estimatedDurationMinutes} min`
                : "Enter duration in minutes"
            }
          />
        </div>
      );

    case "text":
      return (
        <div>
          <label className={labelClassName}>Your response</label>
          <textarea
            value={textDraft}
            onChange={(event) => onTextChange(event.target.value)}
            rows={3}
            className={inputClassName}
            placeholder="Type your response..."
          />
        </div>
      );

    case "photo":
      return (
        <div>
          <label className={labelClassName}>Evidence photos</label>

          <button
            type="button"
            onClick={onOpenUploader}
            className="mt-1.5 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-xs font-semibold text-slate-500 hover:border-emerald-300 hover:bg-emerald-50/40 hover:text-emerald-700"
          >
            <Camera className="h-4 w-4" />
            Add a photo
          </button>

          {evidenceDraft.length > 0 && (
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
              {evidenceDraft.map((url) => (
                <div
                  key={url}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-slate-200/80"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt="Activity evidence"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => onRemoveEvidence(url)}
                    aria-label="Remove evidence"
                    className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900/70 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      );

    case "single_choice":
      return (
        <fieldset>
          <legend className={labelClassName}>Choose one option</legend>

          <div className="mt-2 space-y-2">
            {(activity.options ?? []).map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-xs transition-colors ${
                  singleChoiceDraft === option
                    ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                }`}
              >
                <input
                  type="radio"
                  name={`activity-${activity._id}`}
                  value={option}
                  checked={singleChoiceDraft === option}
                  onChange={() => onSingleChoiceChange(option)}
                  className="accent-emerald-600"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
      );

    case "multiple_choice":
      return (
        <fieldset>
          <legend className={labelClassName}>Select all that apply</legend>

          <div className="mt-2 space-y-2">
            {(activity.options ?? []).map((option) => {
              const isSelected = multipleChoiceDraft.includes(option);

              return (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-3 text-xs transition-colors ${
                    isSelected
                      ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={(event) =>
                      onMultipleChoiceChange(
                        event.target.checked
                          ? [...multipleChoiceDraft, option]
                          : multipleChoiceDraft.filter(
                              (item) => item !== option,
                            ),
                      )
                    }
                    className="accent-emerald-600"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      );

    case "scale": {
      const scaleConfig = activity.scaleConfig;

      if (!scaleConfig) {
        return (
          <p role="alert" className="text-xs font-medium text-rose-600">
            Scale configuration is unavailable for this activity.
          </p>
        );
      }

      return (
        <div>
          <label className={labelClassName}>Select your rating</label>

          <div className="mt-3 flex flex-wrap gap-2">
            {Array.from(
              {
                length: scaleConfig.max - scaleConfig.min + 1,
              },
              (_, index) => scaleConfig.min + index,
            ).map((value) => {
              const isSelected = scaleDraft === value;
              const scaleLabel = scaleConfig.labels?.find(
                (item) => item.value === value,
              )?.label;

              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => onScaleChange(value)}
                  aria-pressed={isSelected}
                  title={scaleLabel}
                  className={`flex min-h-11 min-w-11 flex-col items-center justify-center rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-white text-slate-600 hover:border-emerald-300"
                  }`}
                >
                  {value}
                  {scaleLabel && (
                    <span className="mt-0.5 max-w-20 text-[9px] font-medium">
                      {scaleLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-2 text-[10px] text-slate-400">
            Range: {scaleConfig.min} – {scaleConfig.max}
          </p>
        </div>
      );
    }

    case "time":
      return (
        <div>
          <label className={labelClassName}>Record time</label>
          <input
            type="time"
            value={timeDraft}
            onChange={(event) => onTimeChange(event.target.value)}
            className={inputClassName}
          />
        </div>
      );

    case "date":
      return (
        <div>
          <label className={labelClassName}>Record date</label>
          <input
            type="date"
            value={dateDraft}
            onChange={(event) => onDateChange(event.target.value)}
            className={inputClassName}
          />
        </div>
      );

    default:
      return null;
  }
}
