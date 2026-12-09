import type { InfiniteScrollResponseDTO } from "../../../../dtos/common/infinite-scroll-response.dto";
import type { UserProgramDayListQueryDTO } from "../../../../dtos/user/program/user-program-day-list-query.dto";
import type { UserProgramDayListResponseDTO } from "../../../../dtos/user/program/user-program-day-list-response.dto";
import type { UserProgramDayDetailsResponseDTO } from "../../../../dtos/user/program/user-program-day-details-response.dto";
import type { UserProgramDaysOverviewResponseDTO } from "../../../../dtos/user/program/user-program-days-overview-response.dto";

export interface IUserProgramDayService {
  browseProgramDays(
    userId: string,
    programId: string,
    query: UserProgramDayListQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<UserProgramDayListResponseDTO>>;

  getDayDetails(
    userId: string,
    programId: string,
    dayNumber: number,
  ): Promise<UserProgramDayDetailsResponseDTO>;

  getProgramDaysOverview(
    userId: string,
    programId: string,
  ): Promise<UserProgramDaysOverviewResponseDTO>;
}
