"use client";

import type { ChangeEvent } from "react";
import { Ruler, Weight } from "lucide-react";

import ProfileField, { profileInputClass } from "./ProfileField";

import type {
  FormErrors,
  FormFields,
} from "@/types/auth/complete-profile/complete-profile.types";

interface Props {
  form: FormFields;
  errors: FormErrors;
  onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

export default function BodyMetricsSection({ form, errors, onChange }: Props) {
  return (
    <section aria-labelledby="body-metrics-heading">
      <h2
        id="body-metrics-heading"
        className="mb-3 text-xs font-semibold uppercase tracking-widest text-gray-400"
      >
        Body metrics
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ProfileField
          id="heightCm"
          label="Height (cm)"
          icon={Ruler}
          error={errors.heightCm}
        >
          <input
            id="heightCm"
            type="number"
            name="heightCm"
            min={1}
            max={300}
            step="any"
            value={form.heightCm}
            placeholder="e.g. 170"
            onChange={onChange}
            className={profileInputClass}
            aria-invalid={Boolean(errors.heightCm)}
            aria-describedby={errors.heightCm ? "heightCm-error" : undefined}
          />
        </ProfileField>

        <ProfileField
          id="weightKg"
          label="Weight (kg)"
          icon={Weight}
          error={errors.weightKg}
        >
          <input
            id="weightKg"
            type="number"
            name="weightKg"
            min={0}
            max={700}
            step="any"
            value={form.weightKg}
            placeholder="e.g. 65"
            onChange={onChange}
            className={profileInputClass}
            aria-invalid={Boolean(errors.weightKg)}
            aria-describedby={errors.weightKg ? "weightKg-error" : undefined}
          />
        </ProfileField>
      </div>
    </section>
  );
}
