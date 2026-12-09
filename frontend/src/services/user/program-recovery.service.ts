import { clientApi } from "@/lib/axios/clientApi";
import { PROGRAM_RECOVERY_ROUTES } from "@/routes/user";

import type { ApiResponseDTO } from "@/dtos/common/api-response.dto";
import type { ProgramRecoveryCheckoutDTO } from "@/dtos/user/program-recovery/program-recovery-checkout.dto";

export const programRecoveryService = {
  async createRecoveryCheckout(
    programId: string,
  ): Promise<ApiResponseDTO<ProgramRecoveryCheckoutDTO>> {
    const response = await clientApi.post<
      ApiResponseDTO<ProgramRecoveryCheckoutDTO>
    >(PROGRAM_RECOVERY_ROUTES.CHECKOUT, { programId });

    return response.data;
  },
};
