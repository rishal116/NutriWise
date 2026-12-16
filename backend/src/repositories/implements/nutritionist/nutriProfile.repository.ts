import { injectable } from "inversify";
import { Types, type UpdateQuery } from "mongoose";
import { BaseRepository } from "../common/base.repository";
import type { INutritionistProfileRepository } from "../../interfaces/nutritionist/INutriProfileRepository";
import {
  NutritionistProfileModel,
  type INutritionistProfile,
} from "../../../models/nutritionistProfile.model";

@injectable()
export class NutritionistProfileRepository
  extends BaseRepository<INutritionistProfile>
  implements INutritionistProfileRepository
{
  constructor() {
    super(NutritionistProfileModel);
  }

  private buildUserFilter(userId: string): {
    userId: Types.ObjectId;
  } {
    return {
      userId: new Types.ObjectId(userId),
    };
  }

  private async updateProfileByUserId(
    userId: string,
    update: UpdateQuery<INutritionistProfile>,
  ): Promise<INutritionistProfile | null> {
    return this._model
      .findOneAndUpdate(this.buildUserFilter(userId), update, {
        new: true,
        runValidators: true,
      })
      .exec();
  }

  async findByUserId(userId: string): Promise<INutritionistProfile | null> {
    return this.findOne(this.buildUserFilter(userId));
  }

  async updateByUserId(
    userId: string,
    data: Partial<INutritionistProfile>,
  ): Promise<INutritionistProfile | null> {
    return this.updateProfileByUserId(userId, {
      $set: data,
    });
  }

  async updateRatingSummary(
    userId: string,
    rating: number,
    totalReviews: number,
  ): Promise<INutritionistProfile | null> {
    return this.updateProfileByUserId(userId, {
      $set: {
        rating,
        totalReviews,
      },
    });
  }

  async findCompleteProfile(
    userId: string,
  ): Promise<INutritionistProfile | null> {
    return this._model
      .findOne(this.buildUserFilter(userId))
      .populate("userId")
      .exec();
  }

  async findApprovedByUserId(
    userId: string,
  ): Promise<INutritionistProfile | null> {
    return this.findOne({
      ...this.buildUserFilter(userId),
      applicationStatus: "approved",
    });
  }
}
