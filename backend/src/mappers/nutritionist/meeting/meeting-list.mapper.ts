import type { MeetingCard } from "../../../types/nutritionist/meeting/meeting-card.type";
import type { MeetingCardResponseDTO } from "../../../dtos/nutritionist/meeting/meeting-card-response.dto";

export class MeetingMapper {
  static toCardResponseDTO(meeting: MeetingCard): MeetingCardResponseDTO {
    return {
      id: meeting._id,
      title: meeting.title,
      user: {
        id: meeting.user._id,
        fullName: meeting.user.fullName,
        email: meeting.user.email,
        ...(meeting.user.profileImage
          ? { profileImage: meeting.user.profileImage }
          : {}),
      },
      scheduledAt: meeting.scheduledAt,
      durationInMinutes: meeting.durationInMinutes,
      ...(meeting.startedAt ? { startedAt: meeting.startedAt } : {}),
      ...(meeting.endedAt ? { endedAt: meeting.endedAt } : {}),
      status: meeting.status,
    };
  }

  static toCardResponseDTOList(
    meetings: MeetingCard[],
  ): MeetingCardResponseDTO[] {
    return meetings.map((meeting) => this.toCardResponseDTO(meeting));
  }
}
