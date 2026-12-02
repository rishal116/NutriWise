
"use client";

import { useEditMeeting } from "./useEditMeeting";
import EditMeetingError from "./EditMeetingError";
import EditMeetingForm from "./EditMeetingForm";
import EditMeetingHeader from "./EditMeetingHeader";
import EditMeetingLoading from "./EditMeetingLoading";

export default function EditMeeting() {
  const {
    meeting,
    title,
    setTitle,
    scheduledAt,
    setScheduledAt,
    duration,
    setDuration,
    minimumDate,
    loading,
    saving,
    error,
    handleSubmit,
    loadMeeting,
    handleBack,
  } = useEditMeeting();

  if (loading) {
    return <EditMeetingLoading />;
  }

  if (error || !meeting) {
    return (
      <EditMeetingError
        onRetry={() => void loadMeeting()}
        onBack={handleBack}
      />
    );
  }

  return (
    <div className="min-w-0 bg-[#f6f8f7] px-4 py-7 pb-12 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-2xl">
        <EditMeetingHeader onBack={handleBack} />

        <EditMeetingForm
          title={title}
          scheduledAt={scheduledAt}
          duration={duration}
          minimumDate={minimumDate}
          saving={saving}
          onTitleChange={setTitle}
          onScheduledAtChange={setScheduledAt}
          onDurationChange={setDuration}
          onSubmit={handleSubmit}
          onCancel={handleBack}
        />
      </div>
    </div>
  );
}
