import { Schema, Types, model } from "mongoose";

import {
  CURRENCY,
  type Currency,
} from "../constants/common/currency.constants";

import {
  FINANCIAL_TRANSACTION_TYPES,
  FINANCIAL_TRANSACTION_STATUSES,
  FINANCIAL_TRANSACTION_INITIATORS,
  FINANCIAL_TRANSACTION_RECIPIENT_TYPES,
} from "../constants/common/financial-transaction.constants";

import type {
  FinancialTransactionType,
  FinancialTransactionStatus,
  FinancialTransactionInitiator,
  FinancialTransactionRecipientType,
} from "../constants/common/financial-transaction.constants";

export interface IFinancialTransaction {
  _id: Types.ObjectId;

  type: FinancialTransactionType;
  status: FinancialTransactionStatus;

  paymentId?: Types.ObjectId | null;
  settlementId?: Types.ObjectId | null;

  userId?: Types.ObjectId | null;

  recipientType?: FinancialTransactionRecipientType | null;
  recipientId?: Types.ObjectId | null;

  amount: number;
  currency: Currency;

  provider: string;
  providerReference?: string | null;

  idempotencyKey: string;

  initiatedBy: FinancialTransactionInitiator;
  initiatedById?: Types.ObjectId | null;

  reason?: string | null;
  failureReason?: string | null;

  processedAt?: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const FinancialTransactionSchema = new Schema<IFinancialTransaction>(
  {
    type: {
      type: String,
      enum: FINANCIAL_TRANSACTION_TYPES,
      required: true,
    },

    status: {
      type: String,
      enum: FINANCIAL_TRANSACTION_STATUSES,
      required: true,
      default: "pending",
    },

    paymentId: {
      type: Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },

    settlementId: {
      type: Schema.Types.ObjectId,
      ref: "Settlement",
      default: null,
    },

    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    recipientType: {
      type: String,
      enum: FINANCIAL_TRANSACTION_RECIPIENT_TYPES,
      default: null,
    },

    recipientId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isSafeInteger,
        message: "Transaction amount must be an integer in paise.",
      },
    },

    currency: {
      type: String,
      enum: [CURRENCY],
      required: true,
      default: CURRENCY,
    },

    provider: {
      type: String,
      required: true,
      trim: true,
    },

    providerReference: {
      type: String,
      trim: true,
      default: null,
    },

    idempotencyKey: {
      type: String,
      required: true,
      trim: true,
    },

    initiatedBy: {
      type: String,
      enum: FINANCIAL_TRANSACTION_INITIATORS,
      required: true,
    },

    initiatedById: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    reason: {
      type: String,
      trim: true,
      maxlength: 500,
      default: null,
    },

    failureReason: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: null,
    },

    processedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

FinancialTransactionSchema.index(
  { idempotencyKey: 1 },
  {
    unique: true,
    name: "unique_financial_transaction_idempotency",
  },
);

FinancialTransactionSchema.index(
  { paymentId: 1, type: 1, createdAt: -1 },
  {
    name: "financial_transaction_payment_history",
  },
);

FinancialTransactionSchema.index(
  { settlementId: 1, type: 1, createdAt: -1 },
  {
    name: "financial_transaction_settlement_history",
  },
);

FinancialTransactionSchema.index(
  { status: 1, createdAt: -1 },
  {
    name: "financial_transaction_status",
  },
);

FinancialTransactionSchema.index(
  { recipientType: 1, recipientId: 1, type: 1, status: 1, createdAt: -1 },
  {
    name: "financial_transaction_recipient_history",
  },
);

export const FinancialTransactionModel = model<IFinancialTransaction>(
  "FinancialTransaction",
  FinancialTransactionSchema,
);
