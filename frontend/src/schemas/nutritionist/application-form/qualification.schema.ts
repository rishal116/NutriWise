import { z } from "zod";

const currentYear = new Date().getFullYear();

export const qualificationSchema = z.object({
  degree: z
    .string()
    .trim()
    .min(2, "Degree must be at least 2 characters")
    .max(100, "Degree cannot exceed 100 characters"),

  fieldOfStudy: z
    .string()
    .trim()
    .min(2, "Field of study must be at least 2 characters")
    .max(150, "Field of study cannot exceed 150 characters"),

  institution: z
    .string()
    .trim()
    .min(2, "Institution must be at least 2 characters")
    .max(200, "Institution cannot exceed 200 characters"),

  year: z
    .string()
    .min(1, "Graduation year is required")
    .regex(/^\d{4}$/, "Enter a valid 4-digit year")
    .transform(Number)
    .pipe(
      z
        .number()
        .int("Year must be a whole number")
        .min(1900, "Enter a valid year")
        .max(currentYear, "Year cannot be in the future"),
    ),
});
