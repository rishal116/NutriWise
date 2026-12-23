
import type { ClientSession, Types } from "mongoose";

import type { IBaseRepository } from "./IBaseRepository";
import type { ISettlement } from "../../../models/settlement.model";

import type {
  SettlementSourceType,
  SettlementRecipientType,
} from "../../../constants/common/settlement.constants";

export interface ISettlementRepository extends IBaseRepository<ISettlement> {
  findByPaymentId(
    paymentId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<ISettlement | null>;

  findBySource(
    sourceType: SettlementSourceType,
    referenceId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<ISettlement | null>;

  findByRecipient(
    recipientType: SettlementRecipientType,
    recipientId: string | Types.ObjectId | null,
    session?: ClientSession,
  ): Promise<ISettlement[]>;

  findByStatus(
    status: ISettlement["status"],
    session?: ClientSession,
  ): Promise<ISettlement[]>;
}
