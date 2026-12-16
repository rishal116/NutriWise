import { z } from "zod";

export const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

export const requiredDateSchema = z
  .preprocess((value) => {
    if (value === "" || value === null || value === undefined) {
      return undefined;
    }

    if (typeof value === "string") {
      const date = new Date(`${value}T00:00:00`);
      return Number.isNaN(date.getTime()) ? undefined : date;
    }

    return value;
  }, z.date().optional())
  .refine((value): value is Date => value instanceof Date, {
    error: "Start date is required",
  });
  

export const optionalDateSchema = z.preprocess((value) => {
  if (value === "" || value === null || value === undefined) {
    return undefined;
  }

  if (typeof value === "string") {
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : date;
  }

  return value;
}, z.date().optional());

export const optionalUrlSchema = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().url("Enter a valid URL").optional(),
);

export const fileListSchema = z
  .custom<FileList>(
    (value) => typeof FileList !== "undefined" && value instanceof FileList,
    "Invalid file selection",
  )
  .optional();

export const validateFile = (
  file: File,
  ctx: z.RefinementCtx,
  path: string,
) => {
  if (file.size > MAX_FILE_SIZE) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: [path],
      message: "File must be less than 5 MB",
    });
  }

  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: [path],
      message: "Only PDF, JPG, and PNG files are allowed",
    });
  }
};
