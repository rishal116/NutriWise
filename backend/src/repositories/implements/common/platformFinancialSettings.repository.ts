import type { ClientSession } from "mongoose";
import { injectable } from "inversify";

import type { IPlatformFinancialSettingsRepository } from "../../interfaces/common/IPlatformFinancialSettingsRepository";
import type { IPlatformFinancialSettings } from "../../../models/platformFinancialSettings.model";

import { PlatformFinancialSettingsModel } from "../../../models/platformFinancialSettings.model";

@injectable()
export class PlatformFinancialSettingsRepository implements IPlatformFinancialSettingsRepository {
  async findPlatformSettings(
    session?: ClientSession,
  ): Promise<IPlatformFinancialSettings | null> {
    return PlatformFinancialSettingsModel.findOne({
      key: "platform",
    })
      .session(session ?? null)
      .exec();
  }

  async createPlatformSettings(
    session?: ClientSession,
  ): Promise<IPlatformFinancialSettings> {
    const settings = await PlatformFinancialSettingsModel.findOneAndUpdate(
      { key: "platform" },
      {
        $setOnInsert: {
          key: "platform",
        },
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
        runValidators: true,
        ...(session ? { session } : {}),
      },
    ).exec();

    if (!settings) {
      throw new Error("Unable to initialize platform financial settings.");
    }

    return settings;
  }

  async updateDefaultCommissionRate(
    commissionRate: number,
    session?: ClientSession,
  ): Promise<IPlatformFinancialSettings | null> {
    return PlatformFinancialSettingsModel.findOneAndUpdate(
      { key: "platform" },
      {
        $set: {
          defaultCommissionRate: commissionRate,
        },
      },
      {
        new: true,
        runValidators: true,
        ...(session ? { session } : {}),
      },
    ).exec();
  }
}
