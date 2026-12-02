
import { z } from "zod";

import {
  MAX_MEETING_DURATION,
  MIN_MEETING_DURATION,
} from "@/constants/meeting";

const isFutureDateTime = (value: string): boolean => {
  if (!value) {
    return false;
  }

  const scheduledAt = new Date(value);

  return (
    Number.isFinite(scheduledAt.getTime()) &&
    scheduledAt.getTime() > Date.now()
  );
};

export const createMeetingSchema = z.object({
  title: z
    .string({ error: "Please enter a session title." })
    .trim()
    .min(1, "Session title is required.")
    .min(3, "Session title must be at least 3 characters.")
    .max(100, "Session title cannot exceed 100 characters."),

  userId: z
    .string({ error: "Please select a client." })
    .min(1, "Please select a client.")
    .regex(/^[a-f\d]{24}$/i, "Please select a valid client."),

  scheduledAt: z
    .string({ error: "Please select a meeting date and time." })
    .min(1, "Please select a meeting date and time.")
    .refine(
      isFutureDateTime,
      "Meeting date and time must be in the future.",
    ),

  durationInMinutes: z
    .number({ error: "Please enter the meeting duration." })
    .int("Meeting duration must be a whole number.")
    .min(
      MIN_MEETING_DURATION,
      `Meeting duration must be at least ${MIN_MEETING_DURATION} minutes.`,
    )
    .max(
      MAX_MEETING_DURATION,
      `Meeting duration cannot exceed ${MAX_MEETING_DURATION} minutes.`,
    ),
});

export type CreateMeetingFormValues = z.infer<typeof createMeetingSchema>;
