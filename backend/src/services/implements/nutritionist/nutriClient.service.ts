import { inject, injectable } from "inversify";
import { TYPES } from "../../../types/types";
import { INutriClientService } from "../../interfaces/nutritionist/INutriClientService";
import { INutriClientRepository } from "../../../repositories/interfaces/nutritionist/client/INutriClientRepository";
import {
  GetClientsQueryDTO,
  GetClientParamsDTO,
} from "../../../dtos/nutritionist/client/client-request.dto";
import { ClientDetailsResponseDTO } from "../../../dtos/nutritionist/client/client-response.dto";
import { CustomError } from "../../../utils/customError";
import { StatusCode } from "../../../enums/statusCode.enum";
import logger from "../../../utils/logger";
import { validateDto } from "../../../middlewares/validateDto.middleware";
import { NutriClientListMapper } from "../../../mappers/nutritionist/client/nutri-client-list.mapper";
import { NutriClientDetailsMapper } from "../../../mappers/nutritionist/client/nutri-client-details.mapper";
import { MeetingClientOptionMapper } from "../../../mappers/nutritionist/client/meeting-client-option.mapper";
import { ClientListItemDTO } from "../../../dtos/nutritionist/client/client-list-item.dto";
import { MeetingClientOptionDTO } from "../../../dtos/nutritionist/client/meeting-client-option.dto";
import { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";
import { GetMeetingEligibleClientsQueryDTO } from "../../../dtos/nutritionist/client/meeting-eligible-clients-query.dto";
import { ClientHealthDetailsDTO } from "../../../dtos/nutritionist/client/client-health-details.dto";
import { GetClientProgramHealthParamsDTO } from "../../../dtos/nutritionist/client/client-program-health-params.dto";
import { NutriClientProgramHealthMapper } from "../../../mappers/nutritionist/client/nutri-client-program-health.mapper";

@injectable()
export class NutriClientService implements INutriClientService {
  constructor(
    @inject(TYPES.INutriClientRepository)
    private readonly _nutriClientRepository: INutriClientRepository,
  ) {}

  async getClients(
    nutritionistId: string,
    query: GetClientsQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<ClientListItemDTO>> {
    logger.debug(
      "Fetching nutritionist clients. nutritionistId=%s",
      nutritionistId,
    );

    const validatedQuery = await validateDto(GetClientsQueryDTO, query);

    const result = await this._nutriClientRepository.findClients(
      nutritionistId,
      validatedQuery,
    );

    logger.info(
      "Fetched %d clients for nutritionistId=%s",
      result.items.length,
      nutritionistId,
    );

    return new InfiniteScrollResponseDTO(
      result.items.map((item) =>
        NutriClientListMapper.toClientListItemDTO(item),
      ),
      result.nextCursor,
      result.hasMore,
    );
  }

  async getClientDetails(
    nutritionistId: string,
    params: GetClientParamsDTO,
  ): Promise<ClientDetailsResponseDTO> {
    logger.debug(
      "Fetching client details. nutritionistId=%s clientId=%s",
      nutritionistId,
      params.clientId,
    );

    const result = await this._nutriClientRepository.findClientDetails(
      params.clientId,
      nutritionistId,
    );

    if (!result) {
      logger.warn(
        "Client not found. nutritionistId=%s clientId=%s",
        nutritionistId,
        params.clientId,
      );

      throw new CustomError("Client not found", StatusCode.NOT_FOUND);
    }

    logger.info("Client details retrieved. clientId=%s", params.clientId);

    return NutriClientDetailsMapper.toClientDetailsResponseDTO(result);
  }

  async getMeetingEligibleClients(
    nutritionistId: string,
    query: GetMeetingEligibleClientsQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<MeetingClientOptionDTO>> {
    const validatedQuery = await validateDto(
      GetMeetingEligibleClientsQueryDTO,
      query,
    );

    const result = await this._nutriClientRepository.findMeetingEligibleClients(
      nutritionistId,
      validatedQuery,
    );

    const items = MeetingClientOptionMapper.toDTOList(result.items);

    logger.info("Meeting-eligible clients retrieved successfully", {
      nutritionistId,
      count: items.length,
      hasMore: result.hasMore,
    });

    return new InfiniteScrollResponseDTO(
      items,
      result.nextCursor,
      result.hasMore,
    );
  }

  async getClientProgramHealth(
    nutritionistId: string,
    params: GetClientProgramHealthParamsDTO,
  ): Promise<ClientHealthDetailsDTO> {
    logger.debug(
      "Fetching client program health. nutritionistId=%s clientId=%s userProgramId=%s",
      nutritionistId,
      params.clientId,
      params.userProgramId,
    );

    const validatedParams = await validateDto(
      GetClientProgramHealthParamsDTO,
      params,
    );

    const health = await this._nutriClientRepository.findClientProgramHealth(
      validatedParams.clientId,
      validatedParams.userProgramId,
      nutritionistId,
    );

    if (!health) {
      logger.warn(
        "Client program health not found. nutritionistId=%s clientId=%s userProgramId=%s",
        nutritionistId,
        validatedParams.clientId,
        validatedParams.userProgramId,
      );

      throw new CustomError(
        "Program health details not found",
        StatusCode.NOT_FOUND,
      );
    }

    logger.info(
      "Client program health retrieved. clientId=%s userProgramId=%s",
      validatedParams.clientId,
      validatedParams.userProgramId,
    );

    return NutriClientProgramHealthMapper.toDTO(health);
  }
}
