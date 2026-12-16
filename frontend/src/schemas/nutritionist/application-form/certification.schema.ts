import { z } from "zod";

import {
  optionalDateSchema,
  optionalUrlSchema,
  fileListSchema,
  validateFile,
} from "./validation.utils";

export const certificationSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Certification name must be at least 2 characters")
      .max(150, "Certification name cannot exceed 150 characters"),

    issuedBy: z
      .string()
      .trim()
      .min(2, "Issued by must be at least 2 characters")
      .max(200, "Issued by cannot exceed 200 characters"),

    certificateUrl: optionalUrlSchema,

    file: fileListSchema,

    issuedAt: optionalDateSchema,

    expiresAt: optionalDateSchema,
  })
  .superRefine((data, ctx) => {
    const hasExistingFile = Boolean(data.certificateUrl);
    const hasNewFile = Boolean(data.file?.length);

    if (!hasExistingFile && !hasNewFile) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["file"],
        message: "Certificate file is required",
      });
    }

    if (data.file && data.file.length > 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["file"],
        message: "Only one certificate file is allowed",
      });
    }

    if (data.file?.[0]) {
      validateFile(data.file[0], ctx, "file");
    }

    if (data.issuedAt && data.expiresAt && data.expiresAt < data.issuedAt) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["expiresAt"],
        message: "Expiry date cannot be before issue date",
      });
    }
  });
