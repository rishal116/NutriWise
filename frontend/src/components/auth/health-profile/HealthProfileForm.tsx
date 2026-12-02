"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import Logo from "@/components/common/Logo";
import { onboardingService } from "@/services/user/onboarding.service";
import { getErrorMessage } from "@/utils/getErrorMessage";
import { completeProfileSchema } from "@/validations/onboarding.validation";

import PersonalDetailsSection from "./PersonalDetailsSection";
import BodyMetricsSection from "./BodyMetricsSection";
import LifestyleSection from "./LifestyleSection";
import GoalsSection from "./GoalsSection";

import HealthProfileActions from "./HealthProfileActions";

import type {
  FormErrors,
  FormFields,
} from "@/types/auth/complete-profile/complete-profile.types";

import { initialForm, toPayload } from "./health-profile.utils";

export default function HealthProfileForm() {
  const router = useRouter();

  const [form, setForm] = useState<FormFields>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateField = (name: keyof FormFields, nextForm: FormFields) => {
    const result = completeProfileSchema.safeParse(toPayload(nextForm));

    const issue = result.success
      ? undefined
      : result.error.issues.find((item) => item.path[0] === name);

    setErrors((previous) => ({
      ...previous,
      [name]: issue?.message ?? "",
    }));
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;

    if (!(name in form)) return;

    const field = name as keyof FormFields;
    const nextForm = { ...form, [field]: value };

    setForm(nextForm);

    if (submitted || errors[field]) {
      validateField(field, nextForm);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setSubmitted(true);

    const validation = completeProfileSchema.safeParse(toPayload(form));

    if (!validation.success) {
      const nextErrors: FormErrors = {};

      for (const issue of validation.error.issues) {
        const field = issue.path[0];

        if (typeof field !== "string" || !(field in form)) {
          continue;
        }

        const key = field as keyof FormFields;

        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }

      setErrors(nextErrors);
      toast.error("Please correct the highlighted fields.");
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await onboardingService.completeProfile(validation.data);

      toast.success(response.message || "Health profile completed!");
      router.replace("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    router.replace("/");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-emerald-50/60 px-4 py-10 sm:py-14">
      <div className="w-full max-w-2xl">
        <section className="rounded-2xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-900/10 sm:p-8 lg:p-10">
          <header className="mb-8 flex flex-col items-center text-center">
            <Logo size="large" linkable={false} />

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-gray-900 sm:text-[28px]">
              Set up your health profile
            </h1>

            <p className="mt-1.5 text-sm text-gray-500">
              Share a few details to personalize your nutrition and wellness
              experience.
            </p>
          </header>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            <PersonalDetailsSection
              form={form}
              errors={errors}
              onChange={handleChange}
            />

            <BodyMetricsSection
              form={form}
              errors={errors}
              onChange={handleChange}
            />

            <LifestyleSection
              form={form}
              errors={errors}
              onChange={handleChange}
            />

            <GoalsSection form={form} errors={errors} onChange={handleChange} />

            <HealthProfileActions loading={loading} onSkip={handleSkip} />
          </form>
        </section>
      </div>
    </main>
  );
}
