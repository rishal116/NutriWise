import { Type, Transform } from "class-transformer";
import {
  IsBoolean,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from "class-validator";

import { WALLET_OWNER_TYPES } from "../../../constants/common/wallet.constants";

export class AdminWalletQueryDTO {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @IsEnum(WALLET_OWNER_TYPES)
  ownerType?: (typeof WALLET_OWNER_TYPES)[number];

  @IsOptional()
  @Transform(({ value }) => {
    if (value === "true") return true;
    if (value === "false") return false;
    return value;
  })
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsIn(["createdAt", "updatedAt", "availableBalance", "escrowBalance"])
  sortBy?: "createdAt" | "updatedAt" | "availableBalance" | "escrowBalance";

  @IsOptional()
  @IsIn(["asc", "desc"])
  sortOrder?: "asc" | "desc";

  @IsOptional()
  @IsString()
  cursor?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;
}
