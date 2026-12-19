"use client";

import Link from "next/link";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Award, ExternalLink, FileCheck, Plus, X } from "lucide-react";

import type { NutritionistApplicationFormValues } from "@/schemas/nutritionist/application-form/nutri-application.schema";

import SectionHeader from "../SectionHeader";
import {
  cardClass,
  errorClass,
  inputClass,
  labelClass,
} from "../application-form.utils";

export default function CertificationsSection() {
  const {
    register,
    control,
    watch,
    formState: { errors },
  } = useFormContext<NutritionistApplicationFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "certifications",
  });

  return (
    <section id="certifications" className={cardClass}>
      <SectionHeader
        icon={Award}
        index={7}
        title="Certifications"
        subtitle="Add your professional certifications and supporting documents"
        action={
          <button
            type="button"
            onClick={() =>
              append({
                name: "",
                issuedBy: "",
                certificateUrl: "",
                issuedAt: "",
                expiresAt: "",
                file: undefined,
              })
            }
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-200 px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        }
      />

      <div className="mt-5 space-y-4">
        {fields.map((field, index) => {
          const certification = watch(`certifications.${index}`);
          const certFile = certification?.file?.[0];

          const existingUrl =
            typeof certification?.certificateUrl === "string"
              ? certification.certificateUrl
              : undefined;

          const certificationErrors = errors.certifications?.[index];

          return (
            <div
              key={field.id}
              className="relative grid gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-2"
            >
              <div>
                <label className={labelClass}>Certification Name *</label>

                <input
                  {...register(`certifications.${index}.name`)}
                  className={inputClass}
                  placeholder="Certified Diabetes Educator"
                />

                {certificationErrors?.name?.message && (
                  <p className={errorClass} role="alert">
                    {certificationErrors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Issued By *</label>

                <input
                  {...register(`certifications.${index}.issuedBy`)}
                  className={inputClass}
                  placeholder="Issuing body"
                />

                {certificationErrors?.issuedBy?.message && (
                  <p className={errorClass} role="alert">
                    {certificationErrors.issuedBy.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>
                  Issue Date{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>

                <input
                  type="date"
                  {...register(`certifications.${index}.issuedAt`)}
                  className={inputClass}
                />

                {certificationErrors?.issuedAt?.message && (
                  <p className={errorClass} role="alert">
                    {certificationErrors.issuedAt.message}
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>
                  Expiry Date{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>

                <input
                  type="date"
                  {...register(`certifications.${index}.expiresAt`)}
                  className={inputClass}
                />

                {certificationErrors?.expiresAt?.message && (
                  <p className={errorClass} role="alert">
                    {certificationErrors.expiresAt.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Certificate File *</label>

                {existingUrl && !certFile && (
                  <Link
                    href={existingUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline"
                  >
                    View current file
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                )}

                <label
                  className={`mt-1 flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm transition-colors ${
                    certFile
                      ? "border-emerald-300 bg-emerald-50/60 text-emerald-700"
                      : "border-slate-200 text-slate-500 hover:border-emerald-400"
                  }`}
                >
                  <FileCheck className="h-4 w-4 shrink-0" />

                  <span className="truncate">
                    {certFile?.name ??
                      (existingUrl ? "Replace file" : "Choose file")}
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                    {...register(`certifications.${index}.file`)}
                  />
                </label>

                {certificationErrors?.file?.message && (
                  <p className={errorClass} role="alert">
                    {certificationErrors.file.message}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => remove(index)}
                aria-label="Remove certification"
                className="absolute -right-2 -top-2 cursor-pointer rounded-full border border-slate-200 bg-white p-1 text-slate-400 shadow-sm hover:border-red-200 hover:text-red-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}

        {fields.length === 0 && (
          <div className="rounded-lg border border-dashed border-slate-200 py-6 text-center text-sm text-slate-400">
            No certifications added yet.
          </div>
        )}

        {/* At least one certification error */}
        {typeof errors.certifications?.message === "string" && (
          <p className={errorClass} role="alert">
            {errors.certifications.message}
          </p>
        )}
      </div>
    </section>
  );
}
