"use client";

import Link from "next/link";
import { useFormContext } from "react-hook-form";
import { ExternalLink, FileCheck, Upload } from "lucide-react";

import type { NutritionistApplicationFormValues } from "@/schemas/nutritionist/application-form/nutri-application.schema";

import SectionHeader from "../SectionHeader";
import {
  cardClass,
  errorClass,
  formatFileSize,
} from "../application-form.utils";

interface ResumeSectionProps {
  isEditMode: boolean;
  existingResumeUrl: string | null;
}

export default function ResumeSection({
  isEditMode,
  existingResumeUrl,
}: ResumeSectionProps) {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext<NutritionistApplicationFormValues>();

  const resumeFile = watch("resume")?.[0];
  const resumeError = errors.resume?.message;

  return (
    <section id="resume" className={cardClass}>
      <SectionHeader
        icon={Upload}
        index={6}
        title="Resume"
        subtitle={
          isEditMode && existingResumeUrl
            ? "Already on file — upload a new one only to replace it"
            : "PDF, JPG, or PNG, max 5MB *"
        }
      />

      {existingResumeUrl && !resumeFile && (
        <Link
          href={existingResumeUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:underline"
        >
          <FileCheck className="h-4 w-4" />
          View current resume
          <ExternalLink className="h-3 w-3" />
        </Link>
      )}

      <label
        className={`mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-6 text-sm transition-colors ${
          resumeFile
            ? "border-emerald-300 bg-emerald-50/60 text-emerald-700"
            : "border-slate-300 text-slate-500 hover:border-emerald-400 hover:text-emerald-600"
        }`}
      >
        {resumeFile ? (
          <>
            <FileCheck className="h-4 w-4 shrink-0 text-emerald-600" />

            <span className="max-w-[70%] truncate font-medium">
              {resumeFile.name}
            </span>

            <span className="shrink-0 text-emerald-500">
              · {formatFileSize(resumeFile.size)}
            </span>
          </>
        ) : (
          <>
            <Upload className="h-4 w-4 shrink-0" />

            {existingResumeUrl
              ? "Click to replace resume"
              : "Click to upload resume"}
          </>
        )}

        <input
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          {...register("resume")}
        />
      </label>

      {typeof resumeError === "string" && (
        <p className={errorClass} role="alert">
          {resumeError}
        </p>
      )}
    </section>
  );
}
