import type { UseFormRegister } from "react-hook-form";

import { inputClass, labelClass } from "./program-day-edit.constants";

import type { ProgramDayEditFormInput } from "./program-day-edit.schema";

interface ProgramDayMetadataFieldsProps {
  register: UseFormRegister<ProgramDayEditFormInput>;
}

export function ProgramDayMetadataFields({
  register,
}: ProgramDayMetadataFieldsProps) {
  return (
    <section className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
      <div>
        <h2 className="text-base font-bold tracking-tight text-slate-900">
          Day information
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Edit the title, objective, and description for this program day.
        </p>
      </div>

      <div>
        <label className={labelClass} htmlFor="program-day-title">
          Day title
        </label>
        <input
          id="program-day-title"
          type="text"
          maxLength={120}
          placeholder="Enter day title"
          {...register("title")}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="program-day-objective">
          Objective
        </label>
        <textarea
          id="program-day-objective"
          rows={2}
          maxLength={500}
          placeholder="What should the user achieve today?"
          {...register("objective")}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="program-day-description">
          Description
        </label>
        <textarea
          id="program-day-description"
          rows={3}
          maxLength={1000}
          placeholder="Describe the focus of this day"
          {...register("description")}
          className={inputClass}
        />
      </div>
    </section>
  );
}
