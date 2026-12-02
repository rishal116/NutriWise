"use client";

import { CalendarClock, Timer } from "lucide-react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { CreateMeetingFormValues } from "@/validations/nutritionist/meeting/create-meeting.validation";
import {
  MAX_MEETING_DURATION,
  MIN_MEETING_DURATION,
} from "@/constants/meeting";
import {
  getMeetingFieldClassName,
  meetingErrorClassName,
} from "./meeting-date.util";

interface MeetingScheduleFieldsProps {
  register: UseFormRegister<CreateMeetingFormValues>;
  errors: FieldErrors<CreateMeetingFormValues>;
  minDateTime: string;
}

export default function MeetingScheduleFields({
  register,
  errors,
  minDateTime,
}: MeetingScheduleFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <label
          htmlFor="meeting-scheduled-at"
          className="ml-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500"
        >
          Date &amp; Time
        </label>

        <div className="relative">
          <CalendarClock
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            id="meeting-scheduled-at"
            type="datetime-local"
            min={minDateTime || undefined}
            {...register("scheduledAt")}
            aria-invalid={Boolean(errors.scheduledAt)}
            aria-describedby={
              errors.scheduledAt ? "meeting-scheduled-at-error" : undefined
            }
            className={`${getMeetingFieldClassName(
              Boolean(errors.scheduledAt),
            )} py-3.5 pl-10 pr-3.5 text-xs font-semibold [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0`}
          />
        </div>

        {errors.scheduledAt && (
          <p
            id="meeting-scheduled-at-error"
            role="alert"
            className={meetingErrorClassName}
          >
            {errors.scheduledAt.message}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="meeting-duration"
          className="ml-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500"
        >
          Duration (mins)
        </label>

        <div className="relative">
          <Timer
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            id="meeting-duration"
            type="number"
            min={MIN_MEETING_DURATION}
            max={MAX_MEETING_DURATION}
            step={1}
            {...register("durationInMinutes", {
              valueAsNumber: true,
            })}
            aria-invalid={Boolean(errors.durationInMinutes)}
            aria-describedby={
              errors.durationInMinutes ? "meeting-duration-error" : undefined
            }
            className={`${getMeetingFieldClassName(
              Boolean(errors.durationInMinutes),
            )} pl-10`}
          />
        </div>

        <p className="ml-1 text-xs text-slate-400">
          Choose between {MIN_MEETING_DURATION} and {MAX_MEETING_DURATION}{" "}
          minutes.
        </p>

        {errors.durationInMinutes && (
          <p
            id="meeting-duration-error"
            role="alert"
            className={meetingErrorClassName}
          >
            {errors.durationInMinutes.message}
          </p>
        )}
      </div>
    </div>
  );
}
