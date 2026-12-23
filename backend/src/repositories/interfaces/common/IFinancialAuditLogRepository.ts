import type { ClientSession, Types } from "mongoose";

import type { IFinancialAuditLog } from "../../../models/financialAuditLog.model";

export interface IFinancialAuditLogRepository {
  create(
    data: Partial<IFinancialAuditLog>,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog>;

  findByTransactionId(
    transactionId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]>;

  findBySettlementId(
    settlementId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]>;

  findByPaymentId(
    paymentId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]>;

  findByWalletId(
    walletId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]>;

  findByActorId(
    actorId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]>;
}
