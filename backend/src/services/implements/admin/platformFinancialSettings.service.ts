import { inject, injectable } from "inversify";

import { TYPES } from "../../../types/types";

import type { IPlatformFinancialSettingsRepository } from "../../../repositories/interfaces/common/IPlatformFinancialSettingsRepository";
import type { IPlatformFinancialSettingsService } from "../../interfaces/admin/IPlatformFinancialSettingsService";

import {
  PlatformFinancialSettingsResponseDTO,
  UpdateDefaultCommissionRateDTO,
} from "../../../dtos/admin/financial/platform-financial-settings.dto";

import { validateDto } from "../../../middlewares/validateDto.middleware";
import logger from "../../../utils/logger";
import { CustomError } from "../../../utils/customError";
import { StatusCode } from "../../../enums/statusCode.enum";

@injectable()
export class PlatformFinancialSettingsService implements IPlatformFinancialSettingsService {
  constructor(
    @inject(TYPES.IPlatformFinancialSettingsRepository)
    private readonly _platformFinancialSettingsRepository: IPlatformFinancialSettingsRepository,
  ) {}

  async getSettings(): Promise<PlatformFinancialSettingsResponseDTO> {
    let settings =
      await this._platformFinancialSettingsRepository.findPlatformSettings();

    if (!settings) {
      try {
        settings =
          await this._platformFinancialSettingsRepository.createPlatformSettings();
      } catch (error) {
        // Another request may have initialized the settings concurrently.
        settings =
          await this._platformFinancialSettingsRepository.findPlatformSettings();

        if (!settings) {
          logger.error("Failed to initialize platform financial settings.", {
            error: error instanceof Error ? error.message : String(error),
          });

          throw error;
        }
      }
    }

    return {
      defaultCommissionRate: settings.defaultCommissionRate,
      updatedAt: settings.updatedAt,
    };
  }

  async getDefaultCommissionRate(): Promise<number> {
    const settings = await this.getSettings();

    return settings.defaultCommissionRate;
  }

  async updateDefaultCommissionRate(
    data: UpdateDefaultCommissionRateDTO,
  ): Promise<PlatformFinancialSettingsResponseDTO> {
    const dto = await validateDto(UpdateDefaultCommissionRateDTO, data);

    const settings =
      await this._platformFinancialSettingsRepository.updateDefaultCommissionRate(
        dto.defaultCommissionRate,
      );

    if (!settings) {
      throw new CustomError(
        "Platform financial settings could not be updated.",
        StatusCode.INTERNAL_SERVER_ERROR,
      );
    }

    logger.info("Platform default commission rate updated.", {
      defaultCommissionRate: settings.defaultCommissionRate,
    });

    return {
      defaultCommissionRate: settings.defaultCommissionRate,
      updatedAt: settings.updatedAt,
    };
  }
}
