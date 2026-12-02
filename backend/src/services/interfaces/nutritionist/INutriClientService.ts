import type { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";

import type {
  GetClientsQueryDTO,
  GetClientParamsDTO,
} from "../../../dtos/nutritionist/client/client-request.dto";

import type { GetMeetingEligibleClientsQueryDTO } from "../../../dtos/nutritionist/client/meeting-eligible-clients-query.dto";

import type { ClientListItemDTO } from "../../../dtos/nutritionist/client/client-list-item.dto";
import type { ClientDetailsResponseDTO } from "../../../dtos/nutritionist/client/client-response.dto";
import type { MeetingClientOptionDTO } from "../../../dtos/nutritionist/client/meeting-client-option.dto";
import { GetClientProgramHealthParamsDTO } from "../../../dtos/nutritionist/client/client-program-health-params.dto";
import { ClientHealthDetailsDTO } from "../../../dtos/nutritionist/client/client-health-details.dto";

export interface INutriClientService {
  getClients(
    nutritionistId: string,
    query: GetClientsQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<ClientListItemDTO>>;

  getClientDetails(
    nutritionistId: string,
    params: GetClientParamsDTO,
  ): Promise<ClientDetailsResponseDTO>;

  getMeetingEligibleClients(
    nutritionistId: string,
    query: GetMeetingEligibleClientsQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<MeetingClientOptionDTO>>;

  getClientProgramHealth(
    nutritionistId: string,
    params: GetClientProgramHealthParamsDTO,
  ): Promise<ClientHealthDetailsDTO>;
}
