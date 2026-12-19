import { useFieldArray, useFormContext } from "react-hook-form";
import { GraduationCap, Plus, X } from "lucide-react";

import type { NutritionistApplicationFormValues } from "@/schemas/nutritionist/application-form/nutri-application.schema";

import SectionHeader from "../SectionHeader";
import {
  blockInvalidNumberKeys,
  blockInvalidPaste,
  cardClass,
  errorClass,
  inputClass,
  labelClass,
} from "../application-form.utils";

export default function QualificationsSection() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<NutritionistApplicationFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "qualifications",
  });

  return (
    <section id="qualifications" className={cardClass}>
      <SectionHeader
        icon={GraduationCap}
        index={1}
        title="Qualifications"
        subtitle="Your degrees and formal education"
        action={
          <button
            type="button"
            onClick={() =>
              append({
                degree: "",
                fieldOfStudy: "",
                institution: "",
                year: "",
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
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="relative grid gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-2"
          >
            <div>
              <label className={labelClass}>Degree *</label>
              <input
                {...register(`qualifications.${index}.degree`)}
                className={inputClass}
                placeholder="B.Sc Nutrition"
              />
              {errors.qualifications?.[index]?.degree && (
                <p className={errorClass}>
                  {errors.qualifications[index].degree?.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Field of Study</label>
              <input
                {...register(`qualifications.${index}.fieldOfStudy`)}
                className={inputClass}
                placeholder="Clinical Nutrition"
              />
              {errors.qualifications?.[index]?.fieldOfStudy && (
                <p className={errorClass}>
                  {errors.qualifications[index].fieldOfStudy?.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Institution *</label>
              <input
                {...register(`qualifications.${index}.institution`)}
                className={inputClass}
                placeholder="University name"
              />
              {errors.qualifications?.[index]?.institution && (
                <p className={errorClass}>
                  {errors.qualifications[index].institution?.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Year *</label>
              <input
                type="number"
                inputMode="numeric"
                onKeyDown={blockInvalidNumberKeys}
                onPaste={blockInvalidPaste}
                {...register(`qualifications.${index}.year`)}
                className={inputClass}
                placeholder={String(new Date().getFullYear())}
              />
              {errors.qualifications?.[index]?.year && (
                <p className={errorClass}>
                  {errors.qualifications[index].year?.message}
                </p>
              )}
            </div>

            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label="Remove qualification"
                className="absolute -right-2 -top-2 rounded-full border border-slate-200 bg-white p-1 text-slate-400 shadow-sm hover:border-red-200 hover:text-red-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ))}

        {errors.qualifications?.root && (
          <p className={errorClass}>{errors.qualifications.root.message}</p>
        )}
      </div>
    </section>
  );
}