
import Image from "next/image";
import { useRouter } from "next/navigation";

import type { MeetingCardResponseDTO } from "@/dtos/nutritionist/meeting/meeting-card-response.dto";

import MeetingMeta from "./MeetingMeta";
import { getMeetingStatusStyles } from "./MeetingListUtils";

interface MeetingCardProps {
  meeting: MeetingCardResponseDTO;
  imageBroken: boolean;
  onImageError: (meetingId: string) => void;
}

export default function MeetingCard({
  meeting,
  imageBroken,
  onImageError,
}: MeetingCardProps) {
  const router = useRouter();

  const profileImage = meeting.user.profileImage;
  const showProfileImage = Boolean(profileImage) && !imageBroken;

  const meetingTime = meeting.endedAt
    ? { label: "Ended At", date: meeting.endedAt }
    : meeting.startedAt
      ? { label: "Started At", date: meeting.startedAt }
      : { label: "Scheduled At", date: meeting.scheduledAt };

  return (
    <article className="flex aspect-square flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md">
      <div className="flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {showProfileImage && profileImage ? (
              <Image
                src={profileImage}
                alt={`${meeting.user.fullName}'s profile`}
                width={48}
                height={48}
                onError={() => onImageError(meeting.id)}
                className="h-12 w-12 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div
                aria-label={`${meeting.user.fullName}'s profile placeholder`}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-semibold text-emerald-700"
              >
                {meeting.user.fullName.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="min-w-0">
              <h3 className="truncate font-semibold text-gray-900">
                {meeting.title}
              </h3>

              <p className="mt-1 truncate text-sm text-gray-500">
                {meeting.user.fullName}
              </p>

              <p className="truncate text-xs text-gray-400">
                {meeting.user.email}
              </p>
            </div>
          </div>

          <span
            className={`w-fit shrink-0 rounded-full border px-3 py-1 text-xs font-medium capitalize ${getMeetingStatusStyles(
              meeting.status,
            )}`}
          >
            {meeting.status}
          </span>
        </div>
      </div>

      <div className="border-t border-gray-100 pt-4">
        <MeetingMeta
          label={meetingTime.label}
          date={meetingTime.date}
          durationInMinutes={meeting.durationInMinutes}
        />

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => router.push(`/nutritionist/meetings/${meeting.id}`)}
            className="rounded-lg border border-emerald-600 px-4 py-2 text-sm font-medium text-emerald-700 transition hover:bg-emerald-50"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
