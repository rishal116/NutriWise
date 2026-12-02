import type { GetMeetingEligibleClientsQueryDTO } from "../../../../dtos/nutritionist/client/meeting-eligible-clients-query.dto";
import type { CursorPaginationResult } from "../../../../types/common/cursor-pagination.types";
import type { IMeetingClientOption } from "../../../../types/nutritionist/client/nutriClientDetails.projection";

export interface IMeetingEligibleClientsQuery {
  execute(
    nutritionistId: string,
    query: GetMeetingEligibleClientsQueryDTO,
  ): Promise<CursorPaginationResult<IMeetingClientOption>>;
}