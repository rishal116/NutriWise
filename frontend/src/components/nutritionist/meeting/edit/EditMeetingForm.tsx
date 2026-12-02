import type { FormEvent } from "react";

import EditMeetingActions from "./EditMeetingActions";
import EditMeetingDurationField from "./EditMeetingDurationField";
import EditMeetingScheduleField from "./EditMeetingScheduleField";
import EditMeetingTitleField from "./EditMeetingTitleField";

interface EditMeetingFormProps {
  title: string;
  scheduledAt: string;
  duration: string;
  minimumDate: string;
  saving: boolean;
  onTitleChange: (value: string) => void;
  onScheduledAtChange: (value: string) => void;
  onDurationChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
}

export default function EditMeetingForm({
  title,
  scheduledAt,
  duration,
  minimumDate,
  saving,
  onTitleChange,
  onScheduledAtChange,
  onDurationChange,
  onSubmit,
  onCancel,
}: EditMeetingFormProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8"
    >
      <EditMeetingTitleField value={title} onChange={onTitleChange} />

      <EditMeetingScheduleField
        value={scheduledAt}
        minimumDate={minimumDate}
        onChange={onScheduledAtChange}
      />

      <EditMeetingDurationField
        value={duration}
        onChange={onDurationChange}
      />

      <EditMeetingActions
        saving={saving}
        disabled={!title.trim() || !scheduledAt || !duration}
        onCancel={onCancel}
      />
    </form>
  );
}