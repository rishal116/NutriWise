
import type { MeetingCardResponseDTO } from "@/dtos/nutritionist/meeting/meeting-card-response.dto";

import MeetingCard from "./MeetingCard";
import MeetingEmptyState from "./MeetingEmptyState";
import MeetingErrorState from "./MeetingErrorState";
import MeetingInfiniteScroll from "./MeetingInfiniteScroll";
import MeetingLoading from "./MeetingLoading";

interface MeetingListContentProps {
  meetings: MeetingCardResponseDTO[];
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  hasFilters: boolean;
  brokenImageIds: string[];
  onImageError: (meetingId: string) => void;
  onRetry: () => void;
  onLoadMore: () => void;
}

export default function MeetingListContent({
  meetings,
  loading,
  loadingMore,
  error,
  hasMore,
  hasFilters,
  brokenImageIds,
  onImageError,
  onRetry,
  onLoadMore,
}: MeetingListContentProps) {
  if (loading && meetings.length === 0) {
    return <MeetingLoading />;
  }

  if (error && meetings.length === 0) {
    return <MeetingErrorState message={error} onRetry={onRetry} />;
  }

  if (meetings.length === 0) {
    return <MeetingEmptyState hasFilters={hasFilters} />;
  }

  return (
    <div className="space-y-5">
      {error && <MeetingErrorState message={error} onRetry={onRetry} />}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {meetings.map((meeting) => (
          <MeetingCard
            key={meeting.id}
            meeting={meeting}
            imageBroken={brokenImageIds.includes(meeting.id)}
            onImageError={onImageError}
          />
        ))}
      </div>

      <MeetingInfiniteScroll
        hasMore={hasMore}
        loading={loadingMore}
        onLoadMore={onLoadMore}
      />

      {loadingMore && <MeetingLoading />}
    </div>
  );
}
