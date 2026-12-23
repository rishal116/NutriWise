import type { ClientSession, Types } from "mongoose";
import { injectable } from "inversify";

import type { IFinancialAuditLogRepository } from "../../interfaces/common/IFinancialAuditLogRepository";
import type { IFinancialAuditLog } from "../../../models/financialAuditLog.model";

import { FinancialAuditLogModel } from "../../../models/financialAuditLog.model";

@injectable()
export class FinancialAuditLogRepository implements IFinancialAuditLogRepository {
  async create(
    data: Partial<IFinancialAuditLog>,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog> {
    const [document] = await FinancialAuditLogModel.create(
      [data],
      session ? { session } : undefined,
    );

    return document.toObject() as IFinancialAuditLog;
  }

  async findByTransactionId(
    transactionId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]> {
    return FinancialAuditLogModel.find({ transactionId })
      .session(session ?? null)
      .sort({ createdAt: -1 })
      .lean<IFinancialAuditLog[]>()
      .exec();
  }

  async findBySettlementId(
    settlementId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]> {
    return FinancialAuditLogModel.find({ settlementId })
      .session(session ?? null)
      .sort({ createdAt: -1 })
      .lean<IFinancialAuditLog[]>()
      .exec();
  }

  async findByPaymentId(
    paymentId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]> {
    return FinancialAuditLogModel.find({ paymentId })
      .session(session ?? null)
      .sort({ createdAt: -1 })
      .lean<IFinancialAuditLog[]>()
      .exec();
  }

  async findByWalletId(
    walletId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]> {
    return FinancialAuditLogModel.find({ walletId })
      .session(session ?? null)
      .sort({ createdAt: -1 })
      .lean<IFinancialAuditLog[]>()
      .exec();
  }

  async findByActorId(
    actorId: string | Types.ObjectId,
    session?: ClientSession,
  ): Promise<IFinancialAuditLog[]> {
    return FinancialAuditLogModel.find({ actorId })
      .session(session ?? null)
      .sort({ createdAt: -1 })
      .lean<IFinancialAuditLog[]>()
      .exec();
  }
}
