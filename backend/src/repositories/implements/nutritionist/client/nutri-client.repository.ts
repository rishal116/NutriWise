import { inject, injectable } from "inversify";

import { TYPES } from "../../../../types/types";

import type { INutriClientRepository } from "../../../interfaces/nutritionist/client/INutriClientRepository";
import type { INutriClientListQuery } from "../../../interfaces/nutritionist/client/INutriClientListQuery";
import type { INutriClientDetailsQuery } from "../../../interfaces/nutritionist/client/INutriClientDetailsQuery";
import type { IMeetingEligibleClientsQuery } from "../../../interfaces/nutritionist/client/IMeetingEligibleClientsQuery";
import type { IClientProgramHealthQuery } from "../../../interfaces/nutritionist/client/IClientProgramHealthQuery";

import type { GetClientsQueryDTO } from "../../../../dtos/nutritionist/client/client-request.dto";
import type { GetMeetingEligibleClientsQueryDTO } from "../../../../dtos/nutritionist/client/meeting-eligible-clients-query.dto";

import type { IClientListProjection } from "../../../../types/nutritionist/client/nutriClientList.projection";
import type {
  IClientDetailsProjection,
  IMeetingClientOption,
  IClientHealthProjection,
} from "../../../../types/nutritionist/client/nutriClientDetails.projection";

import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";

@injectable()
export class NutriClientRepository implements INutriClientRepository {
  constructor(
    @inject(TYPES.INutriClientListQuery)
    private readonly clientListQuery: INutriClientListQuery,

    @inject(TYPES.INutriClientDetailsQuery)
    private readonly clientDetailsQuery: INutriClientDetailsQuery,

    @inject(TYPES.IMeetingEligibleClientsQuery)
    private readonly meetingEligibleClientsQuery: IMeetingEligibleClientsQuery,

    @inject(TYPES.IClientProgramHealthQuery)
    private readonly clientProgramHealthQuery: IClientProgramHealthQuery,
  ) {}

  findClients(
    nutritionistId: string,
    query: GetClientsQueryDTO,
  ): Promise<CursorPaginationResult<IClientListProjection>> {
    return this.clientListQuery.execute(nutritionistId, query);
  }

  findClientDetails(
    clientId: string,
    nutritionistId: string,
  ): Promise<IClientDetailsProjection | null> {
    return this.clientDetailsQuery.execute(clientId, nutritionistId);
  }

  findMeetingEligibleClients(
    nutritionistId: string,
    query: GetMeetingEligibleClientsQueryDTO,
  ): Promise<CursorPaginationResult<IMeetingClientOption>> {
    return this.meetingEligibleClientsQuery.execute(nutritionistId, query);
  }

  findClientProgramHealth(
    clientId: string,
    userProgramId: string,
    nutritionistId: string,
  ): Promise<IClientHealthProjection | null> {
    return this.clientProgramHealthQuery.execute(
      clientId,
      userProgramId,
      nutritionistId,
    );
  }
}
