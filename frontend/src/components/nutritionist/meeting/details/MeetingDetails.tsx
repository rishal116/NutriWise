"use client";

import { MeetingStatus } from "@/enums/nutritionist/meeting/meeting.enum";

import MeetingActivityCard from "./MeetingActivityCard";
import MeetingCancelDialog from "./MeetingCancelDialog";
import MeetingClientCard from "./MeetingClientCard";
import MeetingDetailsError from "./MeetingDetailsError";
import MeetingDetailsHeader from "./MeetingDetailsHeader";
import MeetingDetailsLoading from "./MeetingDetailsLoading";
import MeetingScheduleCard from "./MeetingScheduleCard";
import MeetingVideoRoomCard from "./MeetingVideoRoomCard";
import {
  getMeetingRoomMessage,
  getMeetingStatusDescription,
} from "./meeting-details.utils";
import useMeetingDetails from "./useMeetingDetails";

export default function MeetingDetails() {
  const {
    meeting,
    loading,
    joining,
    cancelling,
    showCancelDialog,
    cancellationReason,
    setShowCancelDialog,
    setCancellationReason,
    reload,
    navigateToMeetings,
    handleJoin,
    handleCancelMeeting,
    router,
  } = useMeetingDetails();

  if (loading) {
    return <MeetingDetailsLoading />;
  }

  if (!meeting) {
    return (
      <MeetingDetailsError
        onRetry={() => reload(true)}
        onBack={navigateToMeetings}
      />
    );
  }

  const isCompleted = meeting.status === MeetingStatus.COMPLETED;
  const isCancelled = meeting.status === MeetingStatus.CANCELLED;
  const isFinished = isCompleted || isCancelled;
  const canJoin = !isFinished && Boolean(meeting.roomId);

  const title = meeting.title?.trim() || "Untitled meeting";

  const duration =
    meeting.durationInMinutes > 0
      ? `${meeting.durationInMinutes} minutes`
      : "Not specified";

  const roomMessage = getMeetingRoomMessage(meeting.status, meeting.roomId);

  return (
    <div className="min-w-0 bg-slate-50 pb-28 lg:pb-12">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8">
        <MeetingDetailsHeader
          title={title}
          status={meeting.status}
          statusDescription={getMeetingStatusDescription(meeting.status)}
          onBack={navigateToMeetings}
          onEdit={() =>
            router.push(
              `/nutritionist/meetings/${encodeURIComponent(meeting.id)}/edit`,
            )
          }
          onCancel={() => setShowCancelDialog(true)}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <MeetingScheduleCard meeting={meeting} duration={duration} />

            <MeetingActivityCard meeting={meeting} isCancelled={isCancelled} />
          </div>

          <aside className="space-y-6">
            <MeetingClientCard meeting={meeting} />

            <MeetingVideoRoomCard
              roomMessage={roomMessage}
              isFinished={isFinished}
              isCompleted={isCompleted}
              canJoin={canJoin}
              joining={joining}
              onJoin={() => handleJoin(meeting.roomId)}
            />
          </aside>
        </div>
      </div>

      {showCancelDialog && (
        <MeetingCancelDialog
          title={title}
          reason={cancellationReason}
          cancelling={cancelling}
          onReasonChange={setCancellationReason}
          onClose={() => setShowCancelDialog(false)}
          onConfirm={() => void handleCancelMeeting(meeting)}
        />
      )}
    </div>
  );
}
