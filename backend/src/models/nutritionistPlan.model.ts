import { Schema, model, Types } from "mongoose";

import {
  CURRENCY,
  type Currency,
} from "../constants/common/currency.constants";

import {
  PLAN_CATEGORIES,
  type PlanCategory,
} from "../constants/nutritionist/plan/plan-category.constants";

import {
  PLAN_STATUSES,
  type PlanStatus,
} from "../constants/nutritionist/plan/plan-status.constants";

export interface INutritionistPlan {
  _id: Types.ObjectId;
  nutritionistId: Types.ObjectId;
  slug: string;
  title: string;
  category: PlanCategory;
  description: string;
  durationDays: number;
  price: number;
  currency: Currency;
  features: string[];
  status: PlanStatus;
  createdAt: Date;
  updatedAt: Date;
}

const NutritionistPlanSchema = new Schema<INutritionistPlan>(
  {
    nutritionistId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 120,
    },

    category: {
      type: String,
      enum: PLAN_CATEGORIES,
      required: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 5000,
    },

    durationDays: {
      type: Number,
      required: true,
      min: 1,
      max: 365,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    currency: {
      type: String,
      enum: [CURRENCY],
      required: true,
      default: CURRENCY,
    },

    features: {
      type: [
        {
          type: String,
          trim: true,
          maxlength: 150,
        },
      ],
      default: [],
      validate: {
        validator: (features: string[]) => features.length <= 20,
        message: "A plan cannot have more than 20 features.",
      },
    },

    status: {
      type: String,
      enum: PLAN_STATUSES,
      default: "draft",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

NutritionistPlanSchema.index({
  nutritionistId: 1,
  status: 1,
});

NutritionistPlanSchema.index({
  category: 1,
  status: 1,
});

NutritionistPlanSchema.index(
  {
    nutritionistId: 1,
    slug: 1,
  },
  {
    unique: true,
  },
);

export const NutritionistPlanModel = model<INutritionistPlan>(
  "NutritionistPlan",
  NutritionistPlanSchema,
);
