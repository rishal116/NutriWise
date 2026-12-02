import { Schema, model, Types } from "mongoose";

import type {
  MeetingCancelledBy,
  MeetingStatus,
} from "../constants/common/meeting.constants";

import {
  MAX_MEETING_DURATION,
  MIN_MEETING_DURATION,
} from "../constants/common/meeting.constants";

export interface IMeeting {
  _id: Types.ObjectId;
  title: string;
  nutritionistId: Types.ObjectId;
  userId: Types.ObjectId;
  roomId: string;
  scheduledAt: Date;
  durationInMinutes: number;
  status: MeetingStatus;
  startedAt?: Date;
  endedAt?: Date;
  cancelledBy?: MeetingCancelledBy;
  cancellationReason?: string;
  deletedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const meetingSchema = new Schema<IMeeting>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    nutritionistId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    roomId: {
      type: String,
      required: true,
      unique: true,
      immutable: true,
      trim: true,
    },
    scheduledAt: {
      type: Date,
      required: true,
    },
    durationInMinutes: {
      type: Number,
      required: true,
      min: MIN_MEETING_DURATION,
      max: MAX_MEETING_DURATION,
      validate: {
        validator: Number.isInteger,
        message: "Meeting duration must be a whole number",
      },
    },
    status: {
      type: String,
      enum: ["scheduled", "ongoing", "completed", "cancelled"],
      required: true,
    },
    startedAt: {
      type: Date,
    },
    endedAt: {
      type: Date,
    },
    cancelledBy: {
      type: String,
      enum: ["user", "nutritionist"],
    },
    cancellationReason: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    deletedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

meetingSchema.index({ nutritionistId: 1, scheduledAt: 1, status: 1 });
meetingSchema.index({ userId: 1, scheduledAt: 1, status: 1 });

export const MeetingModel = model<IMeeting>("Meeting", meetingSchema);
