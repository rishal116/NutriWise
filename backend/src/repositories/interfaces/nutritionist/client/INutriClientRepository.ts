import { Types } from "mongoose";
import { GetClientsQueryDTO } from "../../../../dtos/nutritionist/client/client-request.dto";
import { IClientListProjection } from "../../../../types/nutritionist/client/nutriClientList.projection";
import {
  IClientDetailsProjection,
  IClientHealthProjection,
  IMeetingClientOption,
} from "../../../../types/nutritionist/client/nutriClientDetails.projection";
import { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import { GetMeetingEligibleClientsQueryDTO } from "../../../../dtos/nutritionist/client/meeting-eligible-clients-query.dto";

export interface INutriClientRepository {
  findClients(
    nutritionistId: string | Types.ObjectId,
    query: GetClientsQueryDTO,
  ): Promise<CursorPaginationResult<IClientListProjection>>;

  findClientDetails(
    clientId: string | Types.ObjectId,
    nutritionistId: string | Types.ObjectId,
  ): Promise<IClientDetailsProjection | null>;

  findMeetingEligibleClients(
    nutritionistId: string,
    query: GetMeetingEligibleClientsQueryDTO,
  ): Promise<CursorPaginationResult<IMeetingClientOption>>;

  findClientProgramHealth(
    clientId: string,
    userProgramId: string,
    nutritionistId: string,
  ): Promise<IClientHealthProjection | null>;
}
