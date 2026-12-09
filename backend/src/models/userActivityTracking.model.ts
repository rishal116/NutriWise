import { Schema, Types, model } from "mongoose";

import {
  PROGRAM_ACTIVITY_CATEGORIES,
  type ProgramActivityCategory,
} from "../constants/user/program/program-activity-category.constants";

import {
  ACTIVITY_VALUE_TYPES,
  type ActivityValueType,
} from "../constants/user/program/activity-value-type.constants";

import {
  ACTIVITY_TRACKING_STATUSES,
  type ActivityTrackingStatus,
} from "../constants/user/program/activity-tracking-status.constants";

export type CreateUserActivityTrackingData = Omit<
  IUserActivityTracking,
  "_id" | "createdAt" | "updatedAt"
>;

export interface IUserActivityTracking {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  userProgramId: Types.ObjectId;
  userProgramDayId: Types.ObjectId;
  activityId: Types.ObjectId;

  title: string;
  category: ProgramActivityCategory;
  valueType: ActivityValueType;

  status: ActivityTrackingStatus;
  value?: boolean | number | string | string[];

  unit?: string;
  skippedReason?: string;
  notes?: string;

  startedAt?: Date | null;
  completedAt?: Date | null;

  createdAt: Date;
  updatedAt: Date;
}

const UserActivityTrackingSchema = new Schema<IUserActivityTracking>(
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

    activityId: {
      type: Schema.Types.ObjectId,
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    category: {
      type: String,
      enum: PROGRAM_ACTIVITY_CATEGORIES,
      required: true,
    },

    valueType: {
      type: String,
      enum: ACTIVITY_VALUE_TYPES,
      required: true,
    },

    status: {
      type: String,
      enum: ACTIVITY_TRACKING_STATUSES,
      required: true,
      default: "not_started",
    },

    value: {
      type: Schema.Types.Mixed,
      default: undefined,
    },

    unit: {
      type: String,
      trim: true,
      maxlength: 30,
    },

    skippedReason: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 2000,
    },

    startedAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

UserActivityTrackingSchema.index(
  { userProgramDayId: 1, activityId: 1 },
  { unique: true },
);

export const UserActivityTrackingModel = model<IUserActivityTracking>(
  "UserActivityTracking",
  UserActivityTrackingSchema,
);
