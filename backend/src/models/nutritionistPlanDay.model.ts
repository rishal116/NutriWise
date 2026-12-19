import { Schema, Types, model } from "mongoose";

import {
  PROGRAM_ACTIVITY_CATEGORIES,
  type ProgramActivityCategory,
} from "../constants/user/program/program-activity-category.constants";

import {
  ACTIVITY_VALUE_TYPES,
  type ActivityValueType,
} from "../constants/user/program/activity-value-type.constants";

export interface IActivityScaleLabel {
  value: number;
  label: string;
}

export interface IActivityScaleConfig {
  min: number;
  max: number;
  labels?: IActivityScaleLabel[];
}

const ActivityScaleLabelSchema = new Schema<IActivityScaleLabel>(
  {
    value: {
      type: Number,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: "Scale label value must be a whole number.",
      },
    },

    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
  },
  {
    _id: false,
  },
);

const ActivityScaleConfigSchema = new Schema<IActivityScaleConfig>(
  {
    min: {
      type: Number,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: "Scale minimum must be a whole number.",
      },
    },

    max: {
      type: Number,
      required: true,
      validate: {
        validator: Number.isInteger,
        message: "Scale maximum must be a whole number.",
      },
    },

    labels: {
      type: [ActivityScaleLabelSchema],
      default: undefined,
    },
  },
  {
    _id: false,
  },
);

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
  scaleConfig?: IActivityScaleConfig;
  isRequired: boolean;
  order: number;
}

export type CreateProgramActivity = Omit<IProgramActivity, "_id">;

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
    type: [
      {
        type: String,
        trim: true,
      },
    ],
    default: undefined,
    validate: {
      validator: (options: string[]) =>
        options.every((option) => option.length > 0) &&
        new Set(options.map((option) => option.toLowerCase())).size ===
          options.length,
      message: "Options must be non-empty and unique.",
    },
  },

  scaleConfig: {
    type: ActivityScaleConfigSchema,
    default: undefined,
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
});

ProgramActivitySchema.pre("validate", function () {
  if (this.valueType === "scale") {
    const scaleConfig = this.scaleConfig;

    if (!scaleConfig) {
      this.invalidate(
        "scaleConfig",
        "Scale configuration is required for scale activities.",
      );
      return;
    }

    if (scaleConfig.min >= scaleConfig.max) {
      this.invalidate(
        "scaleConfig.max",
        "Scale maximum must be greater than its minimum.",
      );
    }

    const labels = scaleConfig.labels ?? [];
    const labelValues = labels.map((item) => item.value);

    if (
      labels.some(
        (item) => item.value < scaleConfig.min || item.value > scaleConfig.max,
      )
    ) {
      this.invalidate(
        "scaleConfig.labels",
        "Scale label values must be within the configured range.",
      );
    }

    if (new Set(labelValues).size !== labelValues.length) {
      this.invalidate(
        "scaleConfig.labels",
        "Each scale value can have only one label.",
      );
    }
  } else if (this.scaleConfig) {
    this.invalidate(
      "scaleConfig",
      "Scale configuration is only allowed for scale activities.",
    );
  }

  if (
    (this.valueType === "single_choice" ||
      this.valueType === "multiple_choice") &&
    (!this.options || this.options.length === 0)
  ) {
    this.invalidate(
      "options",
      "At least one option is required for choice activities.",
    );
  }
});

export interface INutritionistPlanDay {
  _id: Types.ObjectId;
  planId: Types.ObjectId;
  dayNumber: number;
  title: string;
  objective?: string;
  description: string;
  activities: IProgramActivity[];
  createdAt: Date;
  updatedAt: Date;
}

export type CreateNutritionistPlanDay = Omit<
  INutritionistPlanDay,
  "_id" | "createdAt" | "updatedAt" | "activities"
> & {
  activities: CreateProgramActivity[];
};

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
