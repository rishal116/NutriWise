import type { ClientSession } from "mongoose";

import type { IPlatformFinancialSettings } from "../../../models/platformFinancialSettings.model";

export interface IPlatformFinancialSettingsRepository {
  findPlatformSettings(
    session?: ClientSession,
  ): Promise<IPlatformFinancialSettings | null>;

  createPlatformSettings(
    session?: ClientSession,
  ): Promise<IPlatformFinancialSettings>;

  updateDefaultCommissionRate(
    commissionRate: number,
    session?: ClientSession,
  ): Promise<IPlatformFinancialSettings | null>;
}
