import type { FormFields } from "@/types/auth/complete-profile/complete-profile.types";

export const initialForm: FormFields = {
  gender: "",
  birthDate: "",
  heightCm: "",
  weightKg: "",
  activityLevel: "",
  dietType: "",
  goal: "",
  targetWeightKg: "",
  preferredTimeline: "",
};

function parseNumber(value: string): number {
  return value.trim() === "" ? Number.NaN : Number(value);
}

export function toPayload(form: FormFields) {
  return {
    ...form,
    heightCm: parseNumber(form.heightCm),
    weightKg: parseNumber(form.weightKg),
    targetWeightKg: form.targetWeightKg.trim()
      ? parseNumber(form.targetWeightKg)
      : undefined,
    preferredTimeline: form.preferredTimeline || undefined,
  };
}
