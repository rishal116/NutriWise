import { plainToInstance } from "class-transformer";

import type { IClientHealthProjection } from "../../../types/nutritionist/client/nutriClientDetails.projection";
import { ClientHealthDetailsDTO } from "../../../dtos/nutritionist/client/client-health-details.dto";

export class NutriClientProgramHealthMapper {
  static toDTO(
    projection: IClientHealthProjection,
  ): ClientHealthDetailsDTO {
    return plainToInstance(ClientHealthDetailsDTO, projection);
  }
}