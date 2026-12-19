
import { useState } from "react";
import { Lock } from "lucide-react";

import EvidenceImageUploader from "@/components/user/tracking/EvidenceImageUploader";
import type { UserProgramDayActivityResponseDTO } from "@/dtos/user/program-day/user-program-day-details.dto";
import { UserActivityTrackingStatus } from "@/types/user/program/user-program-day.types";
import { userActivityTrackingService } from "@/services/user/user-activity-tracking.service";

import type { ActivityAction } from "./program-day.types";

import ActivityCardHeader from "../tracking/ActivityCardHeader";
import ActivityCardMeta from "../tracking/ActivityCardMeta";
import ActivityCardActions from "../tracking/ActivityCardActions";
import ActivitySkipForm from "../tracking/ActivitySkipForm";
import ActivityValueInput from "./ActivityValueInput";
import ReadOnlySummary from "./ReadOnlySummary";

export interface ActivityCardProps {
  programId: string;
  dayId: string;
  activity: UserProgramDayActivityResponseDTO;
  isDayLocked: boolean;
  isPending: boolean;
  onAction: (action: ActivityAction) => void;
}

export default function ActivityCard({
  programId,
  dayId,
  activity,
  isDayLocked,
  isPending,
  onAction,
}: ActivityCardProps) {
  const { tracking } = activity;
  const initialValue = tracking.value;

  const isCompleted = tracking.status === UserActivityTrackingStatus.COMPLETED;
  const isSkipped = tracking.status === UserActivityTrackingStatus.SKIPPED;

  const isNotStarted =
    tracking.status === UserActivityTrackingStatus.NOT_STARTED;

  const isInProgress =
    tracking.status === UserActivityTrackingStatus.IN_PROGRESS;

  const [showSkipInput, setShowSkipInput] = useState(false);
  const [skipReasonDraft, setSkipReasonDraft] = useState(
    tracking.skippedReason ?? "",
  );

  const [numberDraft, setNumberDraft] = useState<number | undefined>(
    typeof initialValue === "number" ? initialValue : activity.targetValue,
  );

  const [durationDraft, setDurationDraft] = useState<number | undefined>(
    typeof initialValue === "number"
      ? initialValue
      : activity.estimatedDurationMinutes,
  );

  const [textDraft, setTextDraft] = useState(
    typeof initialValue === "string" && activity.valueType === "text"
      ? initialValue
      : (tracking.notes ?? ""),
  );

  const [booleanDraft, setBooleanDraft] = useState<boolean | undefined>(
    typeof initialValue === "boolean" ? initialValue : undefined,
  );

  const [evidenceDraft, setEvidenceDraft] = useState<string[]>(
    activity.valueType === "photo" && Array.isArray(initialValue)
      ? initialValue
      : [],
  );

  const [singleChoiceDraft, setSingleChoiceDraft] = useState(
    activity.valueType === "single_choice" && typeof initialValue === "string"
      ? initialValue
      : "",
  );

  const [multipleChoiceDraft, setMultipleChoiceDraft] = useState<string[]>(
    activity.valueType === "multiple_choice" && Array.isArray(initialValue)
      ? initialValue
      : [],
  );

  const [scaleDraft, setScaleDraft] = useState<number | undefined>(
    activity.valueType === "scale" && typeof initialValue === "number"
      ? initialValue
      : undefined,
  );

  const [timeDraft, setTimeDraft] = useState(
    activity.valueType === "time" && typeof initialValue === "string"
      ? initialValue
      : "",
  );

  const [dateDraft, setDateDraft] = useState(
    activity.valueType === "date" && typeof initialValue === "string"
      ? initialValue
      : "",
  );

  const [isUploaderOpen, setIsUploaderOpen] = useState(false);

  const canComplete = (() => {
    switch (activity.valueType) {
      case "boolean":
        return booleanDraft !== undefined;

      case "number":
        return numberDraft !== undefined && Number.isFinite(numberDraft);

      case "duration":
        return (
          durationDraft !== undefined &&
          Number.isFinite(durationDraft) &&
          durationDraft >= 0
        );

      case "text":
        return textDraft.trim().length > 0;

      case "photo":
        return evidenceDraft.length > 0;

      case "single_choice":
        return singleChoiceDraft.length > 0;

      case "multiple_choice":
        return multipleChoiceDraft.length > 0;

      case "scale":
        return (
          scaleDraft !== undefined &&
          Number.isInteger(scaleDraft) &&
          scaleDraft >= (activity.scaleConfig?.min ?? 0) &&
          scaleDraft <= (activity.scaleConfig?.max ?? 0)
        );

      case "time":
        return timeDraft.length > 0;

      case "date":
        return dateDraft.length > 0;

      default:
        return false;
    }
  })();

  async function uploadEvidencePhoto(file: File): Promise<{ url: string }> {
    const response = await userActivityTrackingService.uploadActivityPhoto(
      programId,
      dayId,
      activity._id,
      file,
    );

    if (!response.success || !response.data?.secureUrl) {
      throw new Error(response.message || "Failed to upload evidence photo");
    }

    return {
      url: response.data.secureUrl,
    };
  }

  function getActivityValue():
    boolean | number | string | string[] | undefined {
    switch (activity.valueType) {
      case "boolean":
        return booleanDraft;

      case "number":
        return numberDraft;

      case "duration":
        return durationDraft;

      case "text":
        return textDraft.trim();

      case "photo":
        return evidenceDraft;

      case "single_choice":
        return singleChoiceDraft;

      case "multiple_choice":
        return multipleChoiceDraft;

      case "scale":
        return scaleDraft;

      case "time":
        return timeDraft;

      case "date":
        return dateDraft;

      default:
        return undefined;
    }
  }

  function handleStart() {
    if (isDayLocked || isPending || !isNotStarted) return;

    onAction({ type: "start" });
  }

  function handleComplete() {
    if (isDayLocked || isPending || !isInProgress || !canComplete) {
      return;
    }

    onAction({
      type: "complete",
      value: getActivityValue(),
    });
  }

  function handleSkipConfirm() {
    if (
      isDayLocked ||
      isPending ||
      !isInProgress ||
      activity.isRequired ||
      !skipReasonDraft.trim()
    ) {
      return;
    }

    onAction({
      type: "skip",
      skippedReason: skipReasonDraft.trim(),
    });

    setShowSkipInput(false);
  }

  function handleRemoveEvidence(url: string) {
    setEvidenceDraft((previous) => previous.filter((item) => item !== url));
  }

  const cardStyle = isCompleted
    ? "border-emerald-200/80 bg-emerald-50/30"
    : isSkipped
      ? "border-slate-200/80 bg-slate-50/60"
      : "border-slate-200/80 hover:border-emerald-300";

  return (
    <div
      className={`rounded-2xl border bg-white p-5 shadow-xs transition-colors duration-150 ${cardStyle}`}
    >
      <ActivityCardHeader activity={activity} />

      <ActivityCardMeta activity={activity} />

      {isDayLocked ? (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-500">
          <Lock className="h-3.5 w-3.5" />
          This day is locked or tracking is unavailable
        </div>
      ) : isNotStarted ? (
        <div className="mt-4 space-y-3 rounded-xl border border-slate-200/80 p-4">
          <p className="text-xs font-medium text-slate-500">
            Start this activity to begin tracking. You can enter your activity
            value after starting.
          </p>

          <ActivityCardActions
            status={tracking.status}
            isRequired={activity.isRequired}
            isPending={isPending}
            canComplete={false}
            onStart={handleStart}
            onComplete={handleComplete}
            onSkip={() => setShowSkipInput(true)}
          />
        </div>
      ) : isInProgress ? (
        <div className="mt-4 space-y-3 rounded-xl border border-slate-200/80 p-4">
          <ActivityValueInput
            activity={activity}
            booleanDraft={booleanDraft}
            onBooleanChange={setBooleanDraft}
            numberDraft={numberDraft}
            onNumberChange={setNumberDraft}
            durationDraft={durationDraft}
            onDurationChange={setDurationDraft}
            textDraft={textDraft}
            onTextChange={setTextDraft}
            evidenceDraft={evidenceDraft}
            onOpenUploader={() => setIsUploaderOpen(true)}
            onRemoveEvidence={handleRemoveEvidence}
            singleChoiceDraft={singleChoiceDraft}
            onSingleChoiceChange={setSingleChoiceDraft}
            multipleChoiceDraft={multipleChoiceDraft}
            onMultipleChoiceChange={setMultipleChoiceDraft}
            scaleDraft={scaleDraft}
            onScaleChange={setScaleDraft}
            timeDraft={timeDraft}
            onTimeChange={setTimeDraft}
            dateDraft={dateDraft}
            onDateChange={setDateDraft}
          />

          {showSkipInput ? (
            <ActivitySkipForm
              reason={skipReasonDraft}
              isPending={isPending}
              onReasonChange={setSkipReasonDraft}
              onConfirm={handleSkipConfirm}
              onCancel={() => setShowSkipInput(false)}
            />
          ) : (
            <ActivityCardActions
              status={tracking.status}
              isRequired={activity.isRequired}
              isPending={isPending}
              canComplete={canComplete}
              onStart={handleStart}
              onComplete={handleComplete}
              onSkip={() => setShowSkipInput(true)}
            />
          )}
        </div>
      ) : (
        <ReadOnlySummary activity={activity} />
      )}

      {isUploaderOpen && (
        <EvidenceImageUploader
          onClose={() => setIsUploaderOpen(false)}
          onUploadSuccess={(url) => {
            setEvidenceDraft((previous) => [...previous, url]);
            setIsUploaderOpen(false);
          }}
          uploadImage={uploadEvidencePhoto}
        />
      )}
    </div>
  );
}
