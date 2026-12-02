"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { CreateMeetingFormValues } from "@/validations/nutritionist/meeting/create-meeting.validation";
import {
  getMeetingFieldClassName,
  meetingErrorClassName,
} from "./meeting-date.util";

interface MeetingTitleFieldProps {
  register: UseFormRegister<CreateMeetingFormValues>;
  errors: FieldErrors<CreateMeetingFormValues>;
}

export default function MeetingTitleField({
  register,
  errors,
}: MeetingTitleFieldProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor="meeting-title"
        className="ml-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500"
      >
        Session Title
      </label>

      <input
        id="meeting-title"
        {...register("title")}
        aria-invalid={Boolean(errors.title)}
        aria-describedby={errors.title ? "meeting-title-error" : undefined}
        placeholder="e.g., Weekly Nutrition Review"
        className={getMeetingFieldClassName(Boolean(errors.title))}
      />

      {errors.title && (
        <p
          id="meeting-title-error"
          role="alert"
          className={meetingErrorClassName}
        >
          {errors.title.message}
        </p>
      )}
    </div>
  );
}
