import { z } from "zod";

import { requiredDateSchema, optionalDateSchema } from "./validation.utils";

export const experienceSchema = z
  .object({
    role: z
      .string()
      .trim()
      .min(2, "Role must be at least 2 characters")
      .max(100, "Role cannot exceed 100 characters"),

    organization: z
      .string()
      .trim()
      .min(2, "Organization must be at least 2 characters")
      .max(200, "Organization cannot exceed 200 characters"),

    startDate: requiredDateSchema,

    endDate: optionalDateSchema,

    isCurrent: z.boolean(),
  })
  .superRefine((data, ctx) => {
    // End date is required when the user is not currently working here.
    if (!data.isCurrent && !data.endDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date is required",
      });
    }

    // End date cannot be before start date.
    if (data.startDate && data.endDate && data.endDate < data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "End date cannot be before start date",
      });
    }

    // Current experience cannot have an end date.
    if (data.isCurrent && data.endDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["endDate"],
        message: "Current experience cannot have an end date",
      });
    }
  });
