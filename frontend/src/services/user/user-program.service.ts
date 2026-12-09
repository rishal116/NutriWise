import { clientApi } from "@/lib/axios/clientApi";
import { USER_PROGRAM_ROUTES } from "@/routes/user";

import type { UserProgramListQuery } from "@/dtos/user/program/user-program-request.dto";
import type { UserProgramCardResponseDTO } from "@/dtos/user/program/user-program-card-response.dto";
import type { UserProgramDetailsResponseDTO } from "@/dtos/user/program/user-program-details.dto";
import type { InfiniteScrollResponseDTO } from "@/dtos/common/infinite-scroll-response.dto";
import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";

export const userProgramService = {
  async browsePrograms(
    query?: UserProgramListQuery,
  ): Promise<
    ApiResponseDTO<InfiniteScrollResponseDTO<UserProgramCardResponseDTO>>
  > {
    const res = await clientApi.get<
      ApiResponseDTO<InfiniteScrollResponseDTO<UserProgramCardResponseDTO>>
    >(USER_PROGRAM_ROUTES.BROWSE, {
      params: query,
    });

    return res.data;
  },

  async getProgramDetails(
    programId: string,
  ): Promise<ApiResponseDTO<UserProgramDetailsResponseDTO>> {
    const res = await clientApi.get<
      ApiResponseDTO<UserProgramDetailsResponseDTO>
    >(USER_PROGRAM_ROUTES.DETAILS(programId));

    return res.data;
  },

  async cancelProgram(
    programId: string,
    cancellationReason: string,
  ): Promise<string> {
    const res = await clientApi.patch<ApiResponseDTO<null>>(
      USER_PROGRAM_ROUTES.CANCEL(programId),
      { cancellationReason },
    );

    return res.data.message;
  },
};