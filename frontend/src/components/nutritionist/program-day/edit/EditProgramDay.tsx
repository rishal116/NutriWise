"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  GripVertical,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";

import type { ActivityValueType } from "@/constants/user/program/activity-value-type.constants";
import type { ProgramActivityCategory } from "@/constants/user/program/program-activity-category.constants";
import type { UpdateNutriProgramDayDTO } from "@/dtos/nutritionist/program-day/nutri-program-day-request.dto";
import type { NutriProgramDayResponseDTO } from "@/dtos/nutritionist/program-day/nutri-program-day-response.dto";
import { nutriProgramDayService } from "@/services/nutritionist/nutri-program-day.service";

import {
  CATEGORY_DEFAULT_VALUE_TYPE,
  errorClass,
} from "./program-day-edit.constants";
import {
  programDayEditSchema,
  type ProgramDayEditFormInput,
  type ProgramDayEditFormValues,
} from "./program-day-edit.schema";
import {
  emptyActivity,
  mapDayToForm,
  mapFormToUpdateDTO,
} from "./program-day-edit.utils";
import { ProgramDayActivityFields } from "./ProgramDayActivityFields";
import { ProgramDayMetadataFields } from "./ProgramDayMetadataFields";

interface EditProgramDayProps {
  programId: string;
  dayId: string;
}

function DetailSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-16 animate-pulse rounded-2xl bg-slate-200" />
      <div className="h-32 animate-pulse rounded-2xl bg-slate-200" />
      <div className="h-32 animate-pulse rounded-2xl bg-slate-200" />
    </div>
  );
}

export function EditProgramDay({ programId, dayId }: EditProgramDayProps) {
  const router = useRouter();

  const [day, setDay] = useState<NutriProgramDayResponseDTO | null>(null);
  const [loading, setLoading] = useState(true);

  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProgramDayEditFormInput, unknown, ProgramDayEditFormValues>({
    resolver: zodResolver(programDayEditSchema),
    defaultValues: {
      title: "",
      objective: "",
      description: "",
      activities: [],
    },
  });

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "activities",
  });

  useEffect(() => {
    let cancelled = false;

    const fetchDay = async () => {
      setLoading(true);

      try {
        const result = await nutriProgramDayService.getProgramDayDetails(dayId);

        if (cancelled) return;

        setDay(result);
        reset(mapDayToForm(result));
      } catch {
        if (cancelled) return;

        setDay(null);
        toast.error("Couldn't load this day.");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    if (!programId || !dayId) {
      setDay(null);
      setLoading(false);
      return;
    }

    void fetchDay();

    return () => {
      cancelled = true;
    };
  }, [programId, dayId, reset]);

  const goBack = () => {
    router.push(`/nutritionist/programs/${programId}/days/${dayId}`);
  };

  const applyValueTypeChange = (
    index: number,
    valueType: ActivityValueType,
  ) => {
    if (valueType !== "number" && valueType !== "duration") {
      setValue(`activities.${index}.targetValue`, undefined);
      setValue(`activities.${index}.unit`, "");
    }

    if (valueType !== "boolean" && valueType !== "duration") {
      setValue(`activities.${index}.estimatedDurationMinutes`, undefined);
    }

    if (valueType !== "single_choice" && valueType !== "multiple_choice") {
      setValue(`activities.${index}.optionsText`, "");
    }

    if (valueType !== "scale") {
      setValue(`activities.${index}.scaleMin`, undefined);
      setValue(`activities.${index}.scaleMax`, undefined);
      setValue(`activities.${index}.scaleLabelsText`, "");
    }
  };

  const applyCategoryChange = (
    index: number,
    category: ProgramActivityCategory,
  ) => {
    const defaultValueType = CATEGORY_DEFAULT_VALUE_TYPE[category];

    setValue(`activities.${index}.valueType`, defaultValueType, {
      shouldDirty: true,
      shouldValidate: true,
    });

    applyValueTypeChange(index, defaultValueType);
  };

  const onSave = async (values: ProgramDayEditFormValues) => {
    if (!day) return;

    const payload: UpdateNutriProgramDayDTO = mapFormToUpdateDTO(values);

    try {
      await nutriProgramDayService.updateProgramDay(dayId, payload);

      toast.success("Day updated successfully.");

      router.push(`/nutritionist/programs/${programId}/days/${dayId}`);
      router.refresh();
    } catch {
      toast.error("Couldn't save changes. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={goBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 transition-colors hover:text-emerald-600"
        >
          <ArrowLeft size={16} />
          Back to day details
        </button>

        {loading ? (
          <DetailSkeleton />
        ) : !day ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center shadow-sm">
            <p className="text-sm font-bold text-slate-700">Day not found</p>
            <p className="mt-1 text-xs text-slate-400">
              This day may have been removed or the link is incorrect.
            </p>
            <button
              type="button"
              onClick={goBack}
              className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
            >
              Back to day details
            </button>
          </div>
        ) : (
          <>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Edit Day {day.dayNumber}
              </h1>
              <p className="mt-1 text-xs font-medium text-slate-500">
                Manage day information, activities, schedules, and requirements.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSave)} className="space-y-5">
              <ProgramDayMetadataFields register={register} />

              <section className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-slate-900">
                      Activities ({fields.length})
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      Add, edit, remove, or reorder activities.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => append(emptyActivity())}
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100 disabled:opacity-50"
                  >
                    <Plus size={14} />
                    Add activity
                  </button>
                </div>

                {errors.activities?.message && (
                  <p className={errorClass}>{errors.activities.message}</p>
                )}

                {fields.length === 0 && (
                  <div className="rounded-2xl border-2 border-dashed border-slate-300 p-8 text-center">
                    <p className="text-xs font-medium text-slate-400">
                      No activities added yet.
                    </p>
                    <button
                      type="button"
                      onClick={() => append(emptyActivity())}
                      className="mt-3 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      Add your first activity
                    </button>
                  </div>
                )}

                {fields.map((field, index) => {
                  const valueType =
                    watch(`activities.${index}.valueType`) ?? "boolean";

                  return (
                    <div
                      key={field.id}
                      className="space-y-4 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex flex-col items-center gap-1 pt-1.5 text-slate-300">
                          <GripVertical size={15} />
                          <span className="text-[10px] font-bold text-slate-400">
                            {index + 1}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <ProgramDayActivityFields
                            index={index}
                            register={register}
                            errors={errors}
                            valueType={valueType}
                            onCategoryChange={(category) =>
                              applyCategoryChange(index, category)
                            }
                            onValueTypeChange={(nextValueType) =>
                              applyValueTypeChange(index, nextValueType)
                            }
                          />
                        </div>

                        <div className="flex shrink-0 flex-col gap-1">
                          <button
                            type="button"
                            onClick={() => move(index, index - 1)}
                            disabled={index === 0 || isSubmitting}
                            aria-label={`Move activity ${index + 1} up`}
                            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <ChevronUp size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => move(index, index + 1)}
                            disabled={
                              index === fields.length - 1 || isSubmitting
                            }
                            aria-label={`Move activity ${index + 1} down`}
                            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <ChevronDown size={15} />
                          </button>

                          <button
                            type="button"
                            onClick={() => remove(index)}
                            disabled={isSubmitting}
                            aria-label={`Remove activity ${index + 1}`}
                            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </section>

              <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-60"
                >
                  <X size={15} />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting || loading || !day}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Save size={15} />
                  {isSubmitting ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
