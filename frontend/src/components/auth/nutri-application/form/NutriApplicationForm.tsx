"use client";

import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { nutritionistApplicationService } from "@/services/nutritionist/nutriApplication.service";
import {
  nutritionistApplicationSchema,
  type NutritionistApplicationFormValues,
  type NutritionistApplicationFormData,
} from "@/schemas/nutritionist/application-form/nutri-application.schema";
import { getErrorMessage } from "@/utils/getErrorMessage";

import ApplicationFormHeader from "./ApplicationFormHeader";
import ApplicationSectionNav from "./ApplicationSectionNav";
import ApplicationSubmitBar from "./ApplicationSubmitBar";

import QualificationsSection from "./sections/QualificationsSection";
import ExperienceSection from "./sections/ExperienceSection";
import SpecializationsSection from "./sections/SpecializationsSection";
import LanguagesSection from "./sections/LanguagesSection";
import BioSection from "./sections/BioSection";
import ResumeSection from "./sections/ResumeSection";
import CertificationsSection from "./sections/CertificationsSection";

import { APPLICATION_FORM_ID } from "./application-form.constants";

export default function NutritionistApplicationForm() {
  const router = useRouter();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingApplication, setIsLoadingApplication] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);
  const [existingResumeUrl, setExistingResumeUrl] = useState<string | null>(
    null,
  );

  const form = useForm<
    NutritionistApplicationFormValues,
    unknown,
    NutritionistApplicationFormData
  >({
    resolver: zodResolver(nutritionistApplicationSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      qualifications: [
        {
          degree: "",
          fieldOfStudy: "",
          institution: "",
          year: "",
        },
      ],
      experiences: [
        {
          role: "",
          organization: "",
          startDate: "",
          endDate: "",
          isCurrent: false,
        },
      ],
      specializations: [],
      languages: [],
      bio: "",
      resumeUrl: "",
      resume: undefined,
      certifications: [],
    },
  });

  const { reset, handleSubmit } = form;

  useEffect(() => {
    let cancelled = false;

    const loadApplication = async () => {
      const params = new URLSearchParams(window.location.search);
      const isReapplication = params.get("mode") === "reapply";

      if (!isReapplication) {
        setIsEditMode(false);
        setIsLoadingApplication(false);
        return;
      }

      try {
        const details =
          await nutritionistApplicationService.getApplicationDetails();

        if (cancelled) return;

        setIsEditMode(true);
        setExistingResumeUrl(details.resumeUrl ?? null);

        reset({
          qualifications: details.qualifications.length
            ? details.qualifications.map((qualification) => ({
                degree: qualification.degree,
                fieldOfStudy: qualification.fieldOfStudy ?? "",
                institution: qualification.institution,
                year: String(qualification.year),
              }))
            : [
                {
                  degree: "",
                  fieldOfStudy: "",
                  institution: "",
                  year: "",
                },
              ],

          experiences: details.experiences.length
            ? details.experiences.map((experience) => ({
                role: experience.role,
                organization: experience.organization,
                startDate: experience.startDate
                  ? new Date(experience.startDate).toISOString().slice(0, 10)
                  : "",
                endDate: experience.endDate
                  ? new Date(experience.endDate).toISOString().slice(0, 10)
                  : "",
                isCurrent: experience.isCurrent,
              }))
            : [
                {
                  role: "",
                  organization: "",
                  startDate: "",
                  endDate: "",
                  isCurrent: false,
                },
              ],

          specializations: details.specializations,
          languages: details.languages,
          bio: details.bio ?? "",

          resumeUrl: details.resumeUrl ?? "",
          resume: undefined,

          certifications: details.certifications.map((certification) => ({
            name: certification.name,
            issuedBy: certification.issuedBy,
            certificateUrl: certification.certificateUrl ?? "",
            issuedAt: certification.issuedAt
              ? new Date(certification.issuedAt).toISOString().slice(0, 10)
              : "",
            expiresAt: certification.expiresAt
              ? new Date(certification.expiresAt).toISOString().slice(0, 10)
              : "",
            file: undefined,
          })),
        });
      } catch (error: unknown) {
        if (!cancelled) {
          toast.error(getErrorMessage(error));
        }
      } finally {
        if (!cancelled) {
          setIsLoadingApplication(false);
        }
      }
    };

    void loadApplication();

    return () => {
      cancelled = true;
    };
  }, [reset]);

  // Submit validated application data.
  const onSubmit = async (values: NutritionistApplicationFormData) => {
    setIsSubmitting(true);

    try {
      const formData = new FormData();

      formData.append("qualifications", JSON.stringify(values.qualifications));

      formData.append("experiences", JSON.stringify(values.experiences));

      formData.append(
        "specializations",
        JSON.stringify(values.specializations),
      );

      formData.append("languages", JSON.stringify(values.languages));
      formData.append("bio", values.bio);

      // Upload a new resume only when selected.
      if (values.resume?.[0]) {
        formData.append("resume", values.resume[0]);
      }

      // Prepare certification metadata and newly uploaded files.
      const uploadedCertificateFiles: File[] = [];

      const certificationMeta = values.certifications.map((certification) => {
        const certificateFile = certification.file?.[0];

        const metadata = {
          name: certification.name,
          issuedBy: certification.issuedBy,
          ...(certification.issuedAt && {
            issuedAt: certification.issuedAt,
          }),
          ...(certification.expiresAt && {
            expiresAt: certification.expiresAt,
          }),
        };

        if (certificateFile) {
          const fileIndex = uploadedCertificateFiles.push(certificateFile) - 1;

          return {
            ...metadata,
            fileIndex,
          };
        }

        return {
          ...metadata,
          certificateUrl: certification.certificateUrl,
        };
      });

      formData.append("certificationMeta", JSON.stringify(certificationMeta));

      // Append files in the same order as their fileIndex.
      uploadedCertificateFiles.forEach((file) => {
        formData.append("certifications", file);
      });

      await nutritionistApplicationService.submitApplication(formData);

      toast.success("Application submitted for review");
      router.push("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const onInvalid = (errors: typeof form.formState.errors) => {
    const errorMessages = Object.entries(errors).map(
      ([field, error]) => `${field}: ${error?.message ?? "Invalid value"}`,
    );

    console.log("Invalid fields:", errorMessages);
  };
  
  if (isLoadingApplication) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-emerald-50/40">
        <Loader2
          className="h-8 w-8 animate-spin text-emerald-500"
          aria-label="Loading application"
        />
      </div>
    );
  }

  return (
    <FormProvider {...form}>
      <main className="min-h-screen bg-emerald-50/40 pb-32">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
          <ApplicationFormHeader isEditMode={isEditMode} />

          <ApplicationSectionNav />

          <form
            id={APPLICATION_FORM_ID}
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            className="space-y-5"
            noValidate
          >
            <QualificationsSection />
            <ExperienceSection />
            <SpecializationsSection />
            <LanguagesSection />
            <BioSection />

            <ResumeSection
              isEditMode={isEditMode}
              existingResumeUrl={existingResumeUrl}
            />

            <CertificationsSection />
          </form>
        </div>

        <ApplicationSubmitBar
          isSubmitting={isSubmitting}
          isEditMode={isEditMode}
        />
      </main>
    </FormProvider>
  );
}
