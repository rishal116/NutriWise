import { Schema, Types, model } from "mongoose";

import {
  DEFAULT_COMMISSION_RATE,
  MIN_COMMISSION_RATE,
  MAX_COMMISSION_RATE,
} from "../constants/common/financial.constants";

export interface IPlatformFinancialSettings {
  _id: Types.ObjectId;
  key: "platform";
  defaultCommissionRate: number;
  createdAt: Date;
  updatedAt: Date;
}

const PlatformFinancialSettingsSchema = new Schema<IPlatformFinancialSettings>(
  {
    key: {
      type: String,
      required: true,
      enum: ["platform"],
      unique: true,
      default: "platform",
    },

    defaultCommissionRate: {
      type: Number,
      required: true,
      default: DEFAULT_COMMISSION_RATE,
      min: MIN_COMMISSION_RATE,
      max: MAX_COMMISSION_RATE,
      validate: {
        validator: Number.isFinite,
        message: "Commission rate must be a valid number.",
      },
    },
  },
  {
    timestamps: true,
  },
);

export const PlatformFinancialSettingsModel = model<IPlatformFinancialSettings>(
  "PlatformFinancialSettings",
  PlatformFinancialSettingsSchema,
);
