
import { useFormContext } from "react-hook-form";
import { FileText } from "lucide-react";

import type { NutritionistApplicationFormValues } from "@/schemas/nutritionist/application-form/nutri-application.schema";

import SectionHeader from "../SectionHeader";
import { cardClass, errorClass, inputClass } from "../application-form.utils";

export default function BioSection() {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<NutritionistApplicationFormValues>();

  const bioValue = watch("bio") ?? "";

  return (
    <section id="bio" className={cardClass}>
      <SectionHeader
        icon={FileText}
        index={5}
        title="Bio"
        subtitle="A short introduction clients will see on your profile"
        action={
          <span
            className={`text-xs font-medium ${
              bioValue.length > 450 ? "text-amber-600" : "text-slate-400"
            }`}
          >
            {bioValue.length}/500
          </span>
        }
      />

      <textarea
        {...register("bio")}
        rows={4}
        maxLength={500}
        className={`${inputClass} resize-none`}
        placeholder="Tell clients about your approach and experience..."
      />

      {errors.bio && (
        <p className={errorClass}>{errors.bio.message}</p>
      )}
    </section>
  );
}
