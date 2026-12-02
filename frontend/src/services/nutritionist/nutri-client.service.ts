import { clientApi } from "@/lib/axios/clientApi";
import { NUTRITIONIST_CLIENT_ROUTES } from "@/routes/nutritionist/client.routes";

import type {
  ClientDetailsResponseDTO,
  ClientListItemDTO,
  MeetingClientOptionDTO,
  ClientHealthDetailsDTO,
} from "@/dtos/nutritionist/client/client-response.dto";
import type { GetClientsQueryDTO } from "@/dtos/nutritionist/client/client-request.dto";
import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";
import type { InfiniteScrollResponseDTO } from "@/dtos/common/infinite-scroll-response.dto";

function requireData<T>(response: ApiResponseDTO<T>): T {
  if (!response.success || response.data === undefined) {
    throw new Error(response.message || "The server returned no data");
  }

  return response.data;
}

export const nutriClientService = {
  async getClients(
    query: GetClientsQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<ClientListItemDTO>> {
    const res = await clientApi.get<
      ApiResponseDTO<InfiniteScrollResponseDTO<ClientListItemDTO>>
    >(NUTRITIONIST_CLIENT_ROUTES.LIST, {
      params: query,
    });

    return requireData(res.data);
  },

  async getMeetingEligibleClients(
    cursor?: string,
    limit?: number,
    search?: string,
  ): Promise<InfiniteScrollResponseDTO<MeetingClientOptionDTO>> {
    const res = await clientApi.get<
      ApiResponseDTO<InfiniteScrollResponseDTO<MeetingClientOptionDTO>>
    >(NUTRITIONIST_CLIENT_ROUTES.MEETING_ELIGIBLE, {
      params: { cursor, limit, search },
    });

    return requireData(res.data);
  },

  async getClientDetails(clientId: string): Promise<ClientDetailsResponseDTO> {
    const res = await clientApi.get<ApiResponseDTO<ClientDetailsResponseDTO>>(
      NUTRITIONIST_CLIENT_ROUTES.DETAILS(clientId),
    );

    return requireData(res.data);
  },

  async getClientProgramHealth(
    clientId: string,
    userProgramId: string,
  ): Promise<ClientHealthDetailsDTO> {
    const res = await clientApi.get<ApiResponseDTO<ClientHealthDetailsDTO>>(
      NUTRITIONIST_CLIENT_ROUTES.PROGRAM_HEALTH(clientId, userProgramId),
    );

    return requireData(res.data);
  },
};