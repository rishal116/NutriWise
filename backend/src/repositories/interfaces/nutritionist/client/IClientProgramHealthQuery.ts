import type { IClientHealthProjection } from "../../../../types/nutritionist/client/nutriClientDetails.projection";

export interface IClientProgramHealthQuery {
  execute(
    clientId: string,
    userProgramId: string,
    nutritionistId: string,
  ): Promise<IClientHealthProjection | null>;
}
