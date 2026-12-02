"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { ArrowLeft } from "lucide-react";

import {
  createMeetingSchema,
  type CreateMeetingFormValues,
} from "@/validations/nutritionist/meeting/create-meeting.validation";
import { nutriMeetingService } from "@/services/nutritionist/nutri-meeting.service";
import type { CreateMeetingDTO } from "@/dtos/nutritionist/meeting/create-meeting.dto";


import { useMeetingClients } from "./use-meeting-clients";
import { getMinDateTimeLocal } from "./meeting-date.util";

import MeetingTitleField from "./MeetingTitleField";
import MeetingClientPicker from "./MeetingClientPicker";
import MeetingScheduleFields from "./MeetingScheduleFields";
import MeetingFormActions from "./MeetingFormActions";

export default function CreateMeetingForm() {
  const router = useRouter();

  const [minDateTime, setMinDateTime] = useState("");

  const {
    clients,
    clientsLoading,
    clientsLoadingMore,
    clientsError,
    hasMore,
    loadClients,
    loadMoreClients,
  } = useMeetingClients();
  const {
    register,
    handleSubmit,
    control,
    trigger,
    getValues,
    formState: { errors, isValid, isSubmitting },
  } = useForm<CreateMeetingFormValues>({
    resolver: zodResolver(createMeetingSchema),
    mode: "onChange",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    void loadClients();
  }, [loadClients]);

  useEffect(() => {
    const updateMinDateTime = () => {
      setMinDateTime(getMinDateTimeLocal());

      if (getValues("scheduledAt")) {
        void trigger("scheduledAt");
      }
    };

    updateMinDateTime();

    const intervalId = window.setInterval(updateMinDateTime, 30_000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [getValues, trigger]);

  const navigateToMeetings = useCallback(() => {
    router.push("/nutritionist/meetings");
  }, [router]);

  const onSubmit = async (values: CreateMeetingFormValues) => {
    const scheduledAt = new Date(values.scheduledAt);

    if (
      !Number.isFinite(scheduledAt.getTime()) ||
      scheduledAt.getTime() <= Date.now()
    ) {
      toast.error("Please select a future date and time.");
      await trigger("scheduledAt");
      return;
    }

    try {
      const payload: CreateMeetingDTO = {
        title: values.title.trim(),
        userId: values.userId,
        scheduledAt: scheduledAt.toISOString(),
        durationInMinutes: values.durationInMinutes,
      };

      await nutriMeetingService.createMeeting(payload);

      toast.success("Session scheduled successfully!");
      navigateToMeetings();
    } catch {
      toast.error("Failed to schedule the session.");
    }
  };

  const noClientsAvailable =
    !clientsLoading && !clientsError && clients.length === 0;

  const isSubmitDisabled =
    isSubmitting ||
    !isValid ||
    clientsLoading ||
    Boolean(clientsError) ||
    noClientsAvailable;

  return (
    <div className="min-w-0 pb-10">
      <div className="mx-auto max-w-2xl px-4 pt-4 sm:px-6 sm:pt-6">
        <button
          type="button"
          onClick={navigateToMeetings}
          aria-label="Back to consultations"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-emerald-700"
        >
          <ArrowLeft size={16} />
          Back to consultations
        </button>

        <section
          aria-labelledby="create-meeting-heading"
          className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
        >
          <h1
            id="create-meeting-heading"
            className="mb-1 text-2xl font-bold tracking-tight text-slate-900"
          >
            Schedule Session
          </h1>

          <p className="mb-8 text-sm font-medium text-slate-500">
            Set up a new consultation with your client.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-6"
          >
            <MeetingTitleField register={register} errors={errors} />

            <div className="space-y-1.5">
              <Controller
                control={control}
                name="userId"
                render={({ field, fieldState }) => (
                  <>
                    <MeetingClientPicker
                      clients={clients}
                      selectedClientId={field.value}
                      clientsLoading={clientsLoading}
                      clientsLoadingMore={clientsLoadingMore}
                      clientsError={clientsError}
                      hasMore={hasMore}
                      onSelect={field.onChange}
                      onRetry={loadClients}
                      onLoadMore={loadMoreClients}
                      hasError={Boolean(fieldState.error)}
                    />

                    {fieldState.error && (
                      <p
                        id="meeting-client-error"
                        role="alert"
                        className="ml-1 text-xs font-medium text-rose-600"
                      >
                        {fieldState.error.message}
                      </p>
                    )}
                  </>
                )}
              />
            </div>

            <MeetingScheduleFields
              register={register}
              errors={errors}
              minDateTime={minDateTime}
            />

            <MeetingFormActions
              isSubmitting={isSubmitting}
              isDisabled={isSubmitDisabled}
              onCancel={navigateToMeetings}
            />
          </form>
        </section>
      </div>
    </div>
  );
}
