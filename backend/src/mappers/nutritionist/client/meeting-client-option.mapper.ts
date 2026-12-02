import type { MeetingClientOptionDTO } from "../../../dtos/nutritionist/client/meeting-client-option.dto";
import type { IMeetingClientOption } from "../../../types/nutritionist/client/nutriClientDetails.projection";

export class MeetingClientOptionMapper {
  static toDTO(client: IMeetingClientOption): MeetingClientOptionDTO {
    return {
      id: client.clientId.toString(),
      fullName: client.fullName,
      email: client.email,
      ...(client.profileImage && {
        profileImage: client.profileImage,
      }),
    };
  }

  static toDTOList(clients: IMeetingClientOption[]): MeetingClientOptionDTO[] {
    return clients.map((client) => this.toDTO(client));
  }
}
