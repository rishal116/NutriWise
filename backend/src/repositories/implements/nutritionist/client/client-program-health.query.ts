import { injectable } from "inversify";

import { UserProgramModel } from "../../../../models/userProgram.model";
import { ProgramHealthModel } from "../../../../models/programHealth.model";

import type { IClientProgramHealthQuery } from "../../../interfaces/nutritionist/client/IClientProgramHealthQuery";

import type { IClientHealthProjection } from "../../../../types/nutritionist/client/nutriClientDetails.projection";

@injectable()
export class ClientProgramHealthQuery implements IClientProgramHealthQuery {
  async execute(
    clientId: string,
    userProgramId: string,
    nutritionistId: string,
  ): Promise<IClientHealthProjection | null> {
    const userProgram = await UserProgramModel.exists({
      _id: userProgramId,
      userId: clientId,
      nutritionistId,
    });

    if (!userProgram) {
      return null;
    }

    return ProgramHealthModel.findOne({
      userProgramId,
      userId: clientId,
    })
      .select({
        _id: 0,
        heightCm: 1,
        currentWeightKg: 1,
        targetWeightKg: 1,
        activityLevel: 1,
        dietType: 1,
        medicalConditions: 1,
        allergies: 1,
        dietaryRestrictions: 1,
        foodPreferences: 1,
        dislikedFoods: 1,
        mealsPerDay: 1,
        dailyWaterIntakeLiters: 1,
        averageSleepHours: 1,
        additionalNotes: 1,
      })
      .lean<IClientHealthProjection | null>()
      .exec();
  }
}
