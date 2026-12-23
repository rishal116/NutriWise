import { Schema, Types, model } from "mongoose";

import {
  FINANCIAL_AUDIT_ACTIONS,
  FINANCIAL_AUDIT_ACTOR_TYPES,
} from "../constants/common/financial-audit.constants";

import type {
  FinancialAuditAction,
  FinancialAuditActorType,
} from "../constants/common/financial-audit.constants";

export interface IFinancialAuditLog {
  _id: Types.ObjectId;

  action: FinancialAuditAction;

  actorType: FinancialAuditActorType;
  actorId?: Types.ObjectId | null;

  transactionId?: Types.ObjectId | null;
  settlementId?: Types.ObjectId | null;
  paymentId?: Types.ObjectId | null;
  walletId?: Types.ObjectId | null;

  description: string;

  previousState?: Record<string, unknown> | null;
  newState?: Record<string, unknown> | null;

  createdAt: Date;
}

const FinancialAuditLogSchema = new Schema<IFinancialAuditLog>(
  {
    action: {
      type: String,
      enum: FINANCIAL_AUDIT_ACTIONS,
      required: true,
    },

    actorType: {
      type: String,
      enum: FINANCIAL_AUDIT_ACTOR_TYPES,
      required: true,
    },

    actorId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    transactionId: {
      type: Schema.Types.ObjectId,
      ref: "FinancialTransaction",
      default: null,
    },

    settlementId: {
      type: Schema.Types.ObjectId,
      ref: "Settlement",
      default: null,
    },

    paymentId: {
      type: Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },

    walletId: {
      type: Schema.Types.ObjectId,
      ref: "Wallet",
      default: null,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    previousState: {
      type: Schema.Types.Mixed,
      default: null,
    },

    newState: {
      type: Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);

FinancialAuditLogSchema.index(
  { transactionId: 1, createdAt: -1 },
  { name: "financial_audit_transaction_history" },
);

FinancialAuditLogSchema.index(
  { settlementId: 1, createdAt: -1 },
  { name: "financial_audit_settlement_history" },
);

FinancialAuditLogSchema.index(
  { paymentId: 1, createdAt: -1 },
  { name: "financial_audit_payment_history" },
);

FinancialAuditLogSchema.index(
  { walletId: 1, createdAt: -1 },
  { name: "financial_audit_wallet_history" },
);

FinancialAuditLogSchema.index(
  { actorId: 1, createdAt: -1 },
  { name: "financial_audit_actor_history" },
);

FinancialAuditLogSchema.index(
  { createdAt: -1 },
  { name: "financial_audit_history" },
);

export const FinancialAuditLogModel = model<IFinancialAuditLog>(
  "FinancialAuditLog",
  FinancialAuditLogSchema,
);
