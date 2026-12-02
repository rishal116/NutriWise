import type {
  MeetingSortBy,
  MeetingSortOrder,
  MeetingStatus,
} from "@/enums/user/meeting/user-meeting.enum";

export interface UserMeetingListQueryDTO {
  limit?: number;
  cursor?: string;
  search?: string;
  status?: MeetingStatus;
  sortBy?: MeetingSortBy;
  sortOrder?: MeetingSortOrder;
}