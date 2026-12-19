
"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Sparkles } from "lucide-react";

import type { NutritionistApplicationFormValues } from "@/schemas/nutritionist/application-form/nutri-application.schema";
import type { Specialization } from "@/constants/nutritionist/profile/specialization.constants";

import { SPECIALIZATIONS } from "@/constants/nutritionist/profile/specialization.constants";
import SectionHeader from "../SectionHeader";
import MultiSelectDropdown from "@/components/common/MultiSelectDropdown";

import {
  cardClass,
  errorClass,
} from "../application-form.utils";
import { specializationLabels } from "../application-form.constants";

export default function SpecializationsSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<NutritionistApplicationFormValues>();

  const specializationOptions = SPECIALIZATIONS.map(
    (specialization: Specialization) => ({
      value: specialization,
      label: specializationLabels[specialization],
    }),
  );

  return (
    <section id="specializations" className={cardClass}>
      <SectionHeader
        icon={Sparkles}
        index={3}
        title="Specializations"
        subtitle="Search and select all your areas of specialization."
      />

      <div className="mt-5">
        <Controller
          name="specializations"
          control={control}
          render={({ field }) => (
            <MultiSelectDropdown
              options={specializationOptions}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Search and select specializations..."
            />
          )}
        />

        {errors.specializations?.message && (
          <p className={errorClass}>
            {String(errors.specializations.message)}
          </p>
        )}
      </div>
    </section>
  );
}
