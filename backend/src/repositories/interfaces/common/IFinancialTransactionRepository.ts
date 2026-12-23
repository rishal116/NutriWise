import type { ClientSession, Types } from "mongoose";

import type { IBaseRepository } from "../common/IBaseRepository";
import type { IFinancialTransaction } from "../../../models/financialTransaction.model";
import type { FinancialTransactionRecipientType } from "../../../constants/common/financial-transaction.constants";

export interface IFinancialTransactionRepository extends IBaseRepository<IFinancialTransaction> {
  findByIdempotencyKey(
    idempotencyKey: string,
    session?: ClientSession,
  ): Promise<IFinancialTransaction | null>;

  findByPaymentId(
    paymentId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialTransaction[]>;

  findBySettlementId(
    settlementId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialTransaction[]>;

  findByRecipient(
    recipientType: FinancialTransactionRecipientType,
    recipientId: string | Types.ObjectId | null,
    session?: ClientSession,
  ): Promise<IFinancialTransaction[]>;
}
