import { z } from "zod";

import { SPECIALIZATIONS } from "@/constants/nutritionist/profile/specialization.constants";
import { LANGUAGES } from "@/constants/nutritionist/profile/language.constants";

import { qualificationSchema } from "./qualification.schema";
import { experienceSchema } from "./experience.schema";
import { certificationSchema } from "./certification.schema";

import {
  fileListSchema,
  optionalUrlSchema,
  validateFile,
} from "./validation.utils";

export const nutritionistApplicationSchema = z
  .object({
    qualifications: z
      .array(qualificationSchema)
      .min(1, "At least one qualification is required"),

    experiences: z
      .array(experienceSchema)
      .min(1, "At least one experience is required"),

    specializations: z
      .array(z.enum(SPECIALIZATIONS))
      .min(1, "Select at least one specialization"),

    languages: z
      .array(z.enum(LANGUAGES))
      .min(1, "Select at least one language"),

    bio: z
      .string()
      .trim()
      .min(1, "Bio is required")
      .max(500, "Bio cannot exceed 500 characters"),

    resumeUrl: optionalUrlSchema,

    resume: fileListSchema,

    certifications: z
      .array(certificationSchema)
      .min(1, "At least one certification is required"),
  })
  .superRefine((data, ctx) => {
    console.log("MAIN SUPER REFINE EXECUTED");

    console.log("Resume URL:", data.resumeUrl);
    console.log("Resume value:", data.resume);
    console.log("Resume length:", data.resume?.length);
    const hasExistingResume = Boolean(data.resumeUrl);
    const hasNewResume = Boolean(data.resume?.length);

    if (!hasExistingResume && !hasNewResume) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["resume"],
        message: "Resume is required",
      });
    }

    if (data.resume && data.resume.length > 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["resume"],
        message: "Only one resume file is allowed",
      });
    }

    if (data.resume?.[0]) {
      validateFile(data.resume[0], ctx, "resume");
    }
  });

export type NutritionistApplicationFormValues = z.input<
  typeof nutritionistApplicationSchema
>;

export type NutritionistApplicationFormData = z.output<
  typeof nutritionistApplicationSchema
>;
