
import { useFieldArray, useFormContext } from "react-hook-form";
import { Briefcase, Plus, X } from "lucide-react";

import type { NutritionistApplicationFormValues } from "@/schemas/nutritionist/application-form/nutri-application.schema";

import SectionHeader from "../SectionHeader";
import {
  cardClass,
  errorClass,
  inputClass,
  labelClass,
} from "../application-form.utils";

export default function ExperienceSection() {
  const {
    register,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<NutritionistApplicationFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "experiences",
  });

  return (
    <section id="experience" className={cardClass}>
      <SectionHeader
        icon={Briefcase}
        index={2}
        title="Work Experience"
        subtitle="Roles you've held in nutrition or healthcare"
        action={
          <button
            type="button"
            onClick={() =>
              append({
                role: "",
                organization: "",
                startDate: undefined,
                endDate: undefined,
                isCurrent: false,
              })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        }
      />

      <div className="mt-5 space-y-4">
        {fields.map((field, index) => {
          const isCurrent = watch(`experiences.${index}.isCurrent`);

          return (
            <div
              key={field.id}
              className="relative grid gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-2"
            >
              <div>
                <label className={labelClass}>Role *</label>
                <input
                  {...register(`experiences.${index}.role`)}
                  className={inputClass}
                  placeholder="Dietitian"
                />
                {errors.experiences?.[index]?.role && (
                  <p className={errorClass}>
                    {errors.experiences[index].role?.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Organization *</label>
                <input
                  {...register(`experiences.${index}.organization`)}
                  className={inputClass}
                  placeholder="Hospital / Clinic name"
                />
                {errors.experiences?.[index]?.organization && (
                  <p className={errorClass}>
                    {errors.experiences[index].organization?.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Start Date *</label>
                <input
                  type="date"
                  {...register(`experiences.${index}.startDate`)}
                  className={inputClass}
                />
                {errors.experiences?.[index]?.startDate && (
                  <p className={errorClass}>
                    {errors.experiences[index].startDate?.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>
                  End Date {!isCurrent && "*"}
                  {isCurrent && (
                    <span className="font-normal text-slate-400">
                      {" "}(Optional)
                    </span>
                  )}
                </label>

                <input
                  type="date"
                  disabled={isCurrent}
                  {...register(`experiences.${index}.endDate`)}
                  className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
                />

                {errors.experiences?.[index]?.endDate && (
                  <p className={errorClass}>
                    {errors.experiences[index].endDate?.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
                  <input
                    type="checkbox"
                    {...register(`experiences.${index}.isCurrent`, {
                      onChange: (event) => {
                        if (event.target.checked) {
                          setValue(`experiences.${index}.endDate`, undefined, {
                            shouldValidate: true,
                            shouldDirty: true,
                          });
                        }
                      },
                    })}
                    className="h-4 w-4 rounded border-slate-300 accent-emerald-600"
                  />
                  I currently work here
                </label>

                {errors.experiences?.[index]?.isCurrent && (
                  <p className={errorClass}>
                    {errors.experiences[index].isCurrent?.message}
                  </p>
                )}
              </div>

              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  aria-label="Remove experience"
                  className="absolute -right-2 -top-2 rounded-full border border-slate-200 bg-white p-1 text-slate-400 shadow-sm hover:border-red-200 hover:text-red-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
