import { Schema, Types, model } from "mongoose";

import {
  PROGRAM_RECOVERY_STATUSES,
  PROGRAM_RECOVERY_TYPES,
  type ProgramRecoveryStatus,
  type ProgramRecoveryType,
} from "../constants/user/program/program-recovery.constants";

export interface IProgramRecoveryRequest {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  userProgramId: Types.ObjectId;
  userProgramDayId: Types.ObjectId;

  type: ProgramRecoveryType;
  status: ProgramRecoveryStatus;

  activeRecoveryKey?: string;

  reason?: string;
  extensionDays: number;

  decisionNote?: string;

  processedAt?: Date | null;
  activatedAt?: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const ProgramRecoveryRequestSchema = new Schema<IProgramRecoveryRequest>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    userProgramId: {
      type: Schema.Types.ObjectId,
      ref: "UserProgram",
      required: true,
    },

    userProgramDayId: {
      type: Schema.Types.ObjectId,
      ref: "UserProgramDay",
      required: true,
    },

    type: {
      type: String,
      enum: PROGRAM_RECOVERY_TYPES,
      required: true,
    },

    status: {
      type: String,
      enum: PROGRAM_RECOVERY_STATUSES,
      required: true,
      default: "pending",
    },

    activeRecoveryKey: {
      type: String,
      default: undefined,
    },

    reason: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    extensionDays: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "Extension days must be a whole number.",
      },
    },

    decisionNote: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    processedAt: {
      type: Date,
      default: null,
    },

    activatedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

ProgramRecoveryRequestSchema.index({
  userProgramId: 1,
  createdAt: -1,
});

ProgramRecoveryRequestSchema.index({
  userId: 1,
  status: 1,
  createdAt: -1,
});

ProgramRecoveryRequestSchema.index({
  userProgramDayId: 1,
  createdAt: -1,
});

ProgramRecoveryRequestSchema.index(
  { activeRecoveryKey: 1 },
  {
    unique: true,
    sparse: true,
  },
);

export const ProgramRecoveryRequestModel = model<IProgramRecoveryRequest>(
  "ProgramRecoveryRequest",
  ProgramRecoveryRequestSchema,
);
