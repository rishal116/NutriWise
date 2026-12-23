import { Schema, Types, model } from "mongoose";

import {
  CURRENCY,
  type Currency,
} from "../constants/common/currency.constants";

import {
  SETTLEMENT_STATUSES,
  type SettlementStatus,
  type SettlementSourceType,
  type SettlementRecipientType,
  SETTLEMENT_RECIPIENT_TYPES,
} from "../constants/common/settlement.constants";

export interface ISettlement {
  _id: Types.ObjectId;

  paymentId: Types.ObjectId;

  source: {
    type: SettlementSourceType;
    referenceId: Types.ObjectId;
  };

  payerId: Types.ObjectId;

  recipient: {
    type: SettlementRecipientType;
    referenceId?: Types.ObjectId | null;
  };

  currency: Currency;

  grossAmountInPaise: number;
  earnedAmountInPaise: number;

  commissionRate: number;
  commissionAmountInPaise: number;
  recipientAmountInPaise: number;

  refundAmountInPaise: number;
  refundedAmountInPaise: number;

  payableAmountInPaise: number;
  paidOutAmountInPaise: number;

  status: SettlementStatus;
  releasedToWalletAmountInPaise: number;

  eligibleAt?: Date | null;
  settledAt?: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const SettlementSchema = new Schema<ISettlement>(
  {
    paymentId: {
      type: Schema.Types.ObjectId,
      ref: "Payment",
      required: true,
    },

    source: {
      type: {
        type: String,
        required: true,
        trim: true,
      },
      referenceId: {
        type: Schema.Types.ObjectId,
        required: true,
      },
      _id: false,
    },

    payerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    recipient: {
      type: {
        type: String,
        required: true,
        enum: SETTLEMENT_RECIPIENT_TYPES,
      },
      referenceId: {
        type: Schema.Types.ObjectId,
        default: null,
      },
      _id: false,
    },

    currency: {
      type: String,
      enum: [CURRENCY],
      required: true,
      default: CURRENCY,
    },

    grossAmountInPaise: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isSafeInteger,
        message: "Gross amount must be a valid integer in paise.",
      },
    },

    earnedAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Earned amount must be a valid integer in paise.",
      },
    },

    commissionRate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
      validate: {
        validator: Number.isFinite,
        message: "Commission rate must be a valid number.",
      },
    },

    commissionAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Commission must be a valid integer in paise.",
      },
    },

    recipientAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Recipient amount must be a valid integer in paise.",
      },
    },

    refundAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Refund entitlement must be a valid integer in paise.",
      },
    },

    refundedAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Refunded amount must be a valid integer in paise.",
      },
    },

    payableAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Payable amount must be a valid integer in paise.",
      },
    },

    paidOutAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isSafeInteger,
        message: "Paid-out amount must be a valid integer in paise.",
      },
    },

    status: {
      type: String,
      enum: SETTLEMENT_STATUSES,
      required: true,
      default: "pending",
    },

    releasedToWalletAmountInPaise: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },

    eligibleAt: {
      type: Date,
      default: null,
    },

    settledAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

SettlementSchema.index(
  { paymentId: 1 },
  {
    unique: true,
    name: "unique_settlement_payment",
  },
);

SettlementSchema.index(
  { "source.type": 1, "source.referenceId": 1 },
  {
    name: "settlement_source_lookup",
  },
);

SettlementSchema.index(
  { "recipient.type": 1, "recipient.referenceId": 1, status: 1, createdAt: -1 },
  {
    name: "settlement_recipient_status",
  },
);

SettlementSchema.index(
  { status: 1, eligibleAt: 1 },
  {
    name: "settlement_eligibility",
  },
);

export const SettlementModel = model<ISettlement>(
  "Settlement",
  SettlementSchema,
);
