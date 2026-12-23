import { Type } from "class-transformer";
import { IsNumber, Max, Min } from "class-validator";

import {
  MIN_COMMISSION_RATE,
  MAX_COMMISSION_RATE,
} from "../../../constants/common/financial.constants";

export class UpdateDefaultCommissionRateDTO {
  @Type(() => Number)
  @IsNumber({
    allowNaN: false,
    allowInfinity: false,
  })
  @Min(MIN_COMMISSION_RATE)
  @Max(MAX_COMMISSION_RATE)
  defaultCommissionRate!: number;
}

export interface PlatformFinancialSettingsResponseDTO {
  defaultCommissionRate: number;
  updatedAt: Date;
}
