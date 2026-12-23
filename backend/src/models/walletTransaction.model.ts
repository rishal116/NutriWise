import { Schema, model, Types } from "mongoose";

import {
  WALLET_TRANSACTION_TYPES,
  WALLET_TRANSACTION_REASONS,
  WALLET_TXN_STATUSES,
} from "../constants/common/wallet-transaction.constants";

import type {
  WalletTransactionType,
  WalletTransactionReason,
  WalletTxnStatus,
} from "../constants/common/wallet-transaction.constants";

export interface IWalletTransaction {
  _id: Types.ObjectId;
  walletId: Types.ObjectId;
  amount: number;
  type: WalletTransactionType;
  reason: WalletTransactionReason;
  balanceBefore: number;
  balanceAfter: number;
  referenceId: string;
  status: WalletTxnStatus;
  createdAt: Date;
}

const WalletTransactionSchema = new Schema<IWalletTransaction>(
  {
    walletId: {
      type: Schema.Types.ObjectId,
      ref: "Wallet",
      required: true,
      index: true,
    },

    amount: {
      type: Number,
      required: true,
      min: 1,
    },

    type: {
      type: String,
      enum: WALLET_TRANSACTION_TYPES,
      required: true,
      index: true,
    },

    reason: {
      type: String,
      enum: WALLET_TRANSACTION_REASONS,
      required: true,
      index: true,
    },

    balanceBefore: {
      type: Number,
      required: true,
      min: 0,
    },

    balanceAfter: {
      type: Number,
      required: true,
      min: 0,
    },

    referenceId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    status: {
      type: String,
      enum: WALLET_TXN_STATUSES,
      default: "success",
      index: true,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);

WalletTransactionSchema.index({
  walletId: 1,
  createdAt: -1,
});

export const WalletTransactionModel = model<IWalletTransaction>(
  "WalletTransaction",
  WalletTransactionSchema,
);
