import type { ClientSession, Types } from "mongoose";
import { injectable } from "inversify";

import { BaseRepository } from "./base.repository";

import type { IFinancialTransactionRepository } from "../../interfaces/common/IFinancialTransactionRepository";
import type { IFinancialTransaction } from "../../../models/financialTransaction.model";
import type { FinancialTransactionRecipientType } from "../../../constants/common/financial-transaction.constants";

import { FinancialTransactionModel } from "../../../models/financialTransaction.model";

@injectable()
export class FinancialTransactionRepository
  extends BaseRepository<IFinancialTransaction>
  implements IFinancialTransactionRepository
{
  constructor() {
    super(FinancialTransactionModel);
  }

  async findByIdempotencyKey(
    idempotencyKey: string,
    session?: ClientSession,
  ): Promise<IFinancialTransaction | null> {
    return this.findOne({ idempotencyKey }, session);
  }

  async findByPaymentId(
    paymentId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialTransaction[]> {
    return this.find({ paymentId }, session, { createdAt: -1 });
  }

  async findBySettlementId(
    settlementId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialTransaction[]> {
    return this.find({ settlementId }, session, { createdAt: -1 });
  }

  async findByRecipient(
    recipientType: FinancialTransactionRecipientType,
    recipientId: string | Types.ObjectId | null,
    session?: ClientSession,
  ): Promise<IFinancialTransaction[]> {
    return this.find({ recipientType, recipientId }, session, {
      createdAt: -1,
    });
  }
}
