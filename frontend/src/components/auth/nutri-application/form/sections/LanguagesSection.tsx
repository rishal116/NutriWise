"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Globe2 } from "lucide-react";

import type { NutritionistApplicationFormValues } from "@/schemas/nutritionist/application-form/nutri-application.schema";
import type { Language } from "@/constants/nutritionist/profile/language.constants";

import { LANGUAGES } from "@/constants/nutritionist/profile/language.constants";
import SectionHeader from "../SectionHeader";
import MultiSelectDropdown from "@/components/common/MultiSelectDropdown";

import { cardClass, errorClass } from "../application-form.utils";
import { languageLabels } from "../application-form.constants";

export default function LanguagesSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<NutritionistApplicationFormValues>();

  const languageOptions = LANGUAGES.map((language: Language) => ({
    value: language,
    label: languageLabels[language],
  }));

  return (
    <section id="languages" className={cardClass}>
      <SectionHeader
        icon={Globe2}
        index={4}
        title="Languages"
        subtitle="Search and select all languages you can communicate in."
      />

      <div className="mt-5">
        <Controller
          name="languages"
          control={control}
          render={({ field }) => (
            <MultiSelectDropdown
              options={languageOptions}
              value={field.value ?? []}
              onChange={field.onChange}
              placeholder="Search and select languages..."
            />
          )}
        />

        {errors.languages?.message && (
          <p className={errorClass}>{String(errors.languages.message)}</p>
        )}
      </div>
    </section>
  );
}
