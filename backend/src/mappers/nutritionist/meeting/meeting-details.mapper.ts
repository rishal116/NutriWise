import type { MeetingDetails } from "../../../types/nutritionist/meeting/meeting-details.type";
import type { MeetingDetailsResponseDTO } from "../../../dtos/nutritionist/meeting/meeting-details-response.dto";

export class MeetingDetailsMapper {
  static toResponseDTO(meeting: MeetingDetails): MeetingDetailsResponseDTO {
    return {
      id: meeting._id,
      title: meeting.title,
      nutritionistId: meeting.nutritionistId,
      user: {
        id: meeting.user._id,
        fullName: meeting.user.fullName,
        email: meeting.user.email,
        ...(meeting.user.profileImage
          ? { profileImage: meeting.user.profileImage }
          : {}),
      },
      roomId: meeting.roomId,
      scheduledAt: meeting.scheduledAt,
      durationInMinutes: meeting.durationInMinutes,
      status: meeting.status,
      ...(meeting.startedAt ? { startedAt: meeting.startedAt } : {}),
      ...(meeting.endedAt ? { endedAt: meeting.endedAt } : {}),
      ...(meeting.cancelledBy ? { cancelledBy: meeting.cancelledBy } : {}),
      ...(meeting.cancellationReason
        ? { cancellationReason: meeting.cancellationReason }
        : {}),
      createdAt: meeting.createdAt,
      updatedAt: meeting.updatedAt,
    };
  }
}
