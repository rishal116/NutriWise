import { injectable } from "inversify";
import type { ClientSession } from "mongoose";

import { ProgramRecoveryRequestModel } from "../../../../models/programRecoveryRequest.model";
import type { IProgramRecoveryRequest } from "../../../../models/programRecoveryRequest.model";
import type { ProgramRecoveryStatus } from "../../../../constants/user/program/program-recovery.constants";

import { BaseRepository } from "../../common/base.repository";
import type { IProgramRecoveryRequestRepository } from "../../../interfaces/user/program/IProgramRecoveryRequestRepository";

@injectable()
export class ProgramRecoveryRequestRepository
  extends BaseRepository<IProgramRecoveryRequest>
  implements IProgramRecoveryRequestRepository
{
  constructor() {
    super(ProgramRecoveryRequestModel);
  }

  async findByUserProgramId(
    userProgramId: string,
  ): Promise<IProgramRecoveryRequest[]> {
    return this._model.find({ userProgramId }).sort({ createdAt: -1 }).lean();
  }

  async findByUserProgramDayId(
    userProgramDayId: string,
  ): Promise<IProgramRecoveryRequest[]> {
    return this._model
      .find({ userProgramDayId })
      .sort({ createdAt: -1 })
      .lean();
  }

  async findByUserIdAndStatus(
    userId: string,
    status: ProgramRecoveryStatus,
  ): Promise<IProgramRecoveryRequest[]> {
    return this._model.find({ userId, status }).sort({ createdAt: -1 }).lean();
  }

  async findByIdAndUser(
    recoveryRequestId: string,
    userId: string,
    session?: ClientSession,
  ): Promise<IProgramRecoveryRequest | null> {
    return this._model
      .findOne({ _id: recoveryRequestId, userId })
      .session(session ?? null)
      .lean();
  }

  async updateStatus(
    recoveryRequestId: string,
    currentStatus: ProgramRecoveryStatus,
    status: ProgramRecoveryStatus,
    session?: ClientSession,
  ): Promise<boolean> {
    const update =
      status === "activated" ||
      status === "rejected" ||
      status === "cancelled" ||
      status === "expired"
        ? {
            $set: { status },
            $unset: { activeRecoveryKey: 1 },
          }
        : {
            $set: { status },
          };

    const result = await this._model.updateOne(
      {
        _id: recoveryRequestId,
        status: currentStatus,
      },
      update,
      { session },
    );

    return result.modifiedCount > 0;
  }
}
