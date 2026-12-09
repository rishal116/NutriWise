import type { ClientSession } from "mongoose";

import type { IProgramRecoveryRequest } from "../../../../models/programRecoveryRequest.model";
import type { IBaseRepository } from "../../common/IBaseRepository";
import type { ProgramRecoveryStatus } from "../../../../constants/user/program/program-recovery.constants";

export interface IProgramRecoveryRequestRepository extends IBaseRepository<IProgramRecoveryRequest> {
  findByUserProgramId(
    userProgramId: string,
  ): Promise<IProgramRecoveryRequest[]>;

  findByUserProgramDayId(
    userProgramDayId: string,
  ): Promise<IProgramRecoveryRequest[]>;

  findByUserIdAndStatus(
    userId: string,
    status: ProgramRecoveryStatus,
  ): Promise<IProgramRecoveryRequest[]>;

  findByIdAndUser(
    recoveryRequestId: string,
    userId: string,
    session?: ClientSession,
  ): Promise<IProgramRecoveryRequest | null>;

  updateStatus(
    recoveryRequestId: string,
    currentStatus: ProgramRecoveryStatus,
    status: ProgramRecoveryStatus,
    session?: ClientSession,
  ): Promise<boolean>;
}
