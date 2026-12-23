import type {
  PlatformFinancialSettingsResponseDTO,
  UpdateDefaultCommissionRateDTO,
} from "../../../dtos/admin/financial/platform-financial-settings.dto";

export interface IPlatformFinancialSettingsService {
  getSettings(): Promise<PlatformFinancialSettingsResponseDTO>;

  getDefaultCommissionRate(): Promise<number>;

  updateDefaultCommissionRate(
    data: UpdateDefaultCommissionRateDTO,
  ): Promise<PlatformFinancialSettingsResponseDTO>;
}
