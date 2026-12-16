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
  CREATION_METHODS,
  type CreationMethod,
} from "../constants/shared/creation-method.constants";

import {
  PLAN_DAY_STATUSES,
  type PlanDayStatus,
} from "../constants/nutritionist/plan/plan-day-status.constants";

export type CreateNutritionistPlanDay = Omit<
  INutritionistPlanDay,
  "_id" | "createdAt" | "updatedAt" | "activities"
> & {
  activities: Omit<IProgramActivity, "_id">[];
};

export interface IProgramActivity {
  _id: Types.ObjectId;
  category: ProgramActivityCategory;
  title: string;
  description?: string;
  instructions?: string;
  valueType: ActivityValueType;
  targetValue?: number;
  unit?: string;
  estimatedDurationMinutes?: number;
  scheduledTime?: string;
  options?: string[];
  isRequired: boolean;
  order: number;
  creationMethod: CreationMethod;
}

export const ProgramActivitySchema = new Schema<IProgramActivity>({
  category: {
    type: String,
    enum: PROGRAM_ACTIVITY_CATEGORIES,
    required: true,
  },

  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150,
  },

  description: {
    type: String,
    trim: true,
    maxlength: 2000,
  },

  instructions: {
    type: String,
    trim: true,
    maxlength: 5000,
  },

  valueType: {
    type: String,
    enum: ACTIVITY_VALUE_TYPES,
    required: true,
  },

  targetValue: {
    type: Number,
    min: 0,
  },

  unit: {
    type: String,
    trim: true,
    maxlength: 30,
  },

  estimatedDurationMinutes: {
    type: Number,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: "Estimated duration must be a whole number of minutes.",
    },
  },

  scheduledTime: {
    type: String,
    trim: true,
    match: /^([01]\d|2[0-3]):([0-5]\d)$/,
  },

  options: {
    type: [String],
    default: undefined,
    validate: {
      validator: (options: string[]) =>
        options.every((option) => option.trim().length > 0) &&
        new Set(options.map((option) => option.trim().toLowerCase())).size ===
          options.length,
      message: "Options must be non-empty and unique.",
    },
  },

  isRequired: {
    type: Boolean,
    required: true,
    default: true,
  },

  order: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
    validate: {
      validator: Number.isInteger,
      message: "Activity order must be a whole number.",
    },
  },

  creationMethod: {
    type: String,
    enum: CREATION_METHODS,
    default: "manual",
    required: true,
  },
});

export interface INutritionistPlanDay {
  _id: Types.ObjectId;
  planId: Types.ObjectId;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  activities: IProgramActivity[];
  creationMethod: CreationMethod;
  status: PlanDayStatus;
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const NutritionistPlanDaySchema = new Schema<INutritionistPlanDay>(
  {
    planId: {
      type: Schema.Types.ObjectId,
      ref: "NutritionistPlan",
      required: true,
    },

    dayNumber: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Day number must be a whole number.",
      },
    },

    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },

    objective: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    activities: {
      type: [ProgramActivitySchema],
      default: [],
    },

    creationMethod: {
      type: String,
      enum: CREATION_METHODS,
      default: "manual",
      required: true,
    },

    status: {
      type: String,
      enum: PLAN_DAY_STATUSES,
      default: "draft",
      required: true,
    },

    approvedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

NutritionistPlanDaySchema.index({ planId: 1, dayNumber: 1 }, { unique: true });

export const NutritionistPlanDayModel = model<INutritionistPlanDay>(
  "NutritionistPlanDay",
  NutritionistPlanDaySchema,
);
