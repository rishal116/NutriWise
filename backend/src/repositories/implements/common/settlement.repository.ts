import type { ClientSession, Types } from "mongoose";

import { BaseRepository } from "./base.repository";

import type { ISettlementRepository } from "../../interfaces/common/ISettlementRepository";
import type { ISettlement } from "../../../models/settlement.model";

import { SettlementModel } from "../../../models/settlement.model";

import type {
  SettlementSourceType,
  SettlementRecipientType,
} from "../../../constants/common/settlement.constants";

export class SettlementRepository
  extends BaseRepository<ISettlement>
  implements ISettlementRepository
{
  constructor() {
    super(SettlementModel);
  }

  async findByPaymentId(
    paymentId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<ISettlement | null> {
    return this.findOne({ paymentId }, session);
  }

  async findBySource(
    sourceType: SettlementSourceType,
    referenceId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<ISettlement | null> {
    return this.findOne(
      {
        "source.type": sourceType,
        "source.referenceId": referenceId,
      },
      session,
    );
  }

  async findByRecipient(
    recipientType: SettlementRecipientType,
    recipientId: string | Types.ObjectId | null,
    session?: ClientSession,
  ): Promise<ISettlement[]> {
    return this.find(
      {
        "recipient.type": recipientType,
        "recipient.referenceId": recipientId,
      },
      session,
      { createdAt: -1 },
    );
  }

  async findByStatus(
    status: ISettlement["status"],
    session?: ClientSession,
  ): Promise<ISettlement[]> {
    return this.find({ status }, session, { createdAt: -1 });
  }
}
