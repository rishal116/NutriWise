import { Type } from "class-transformer";
import {
  IsEnum,
  IsIn,
  IsInt,
  IsMongoId,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from "class-validator";
import {
  WALLET_TRANSACTION_REASONS,
  WALLET_TRANSACTION_TYPES,
  WALLET_TXN_STATUSES,
} from "../../../constants/common/wallet-transaction.constants";

export class AdminWalletTransactionQueryDTO {
  @IsMongoId()
  walletId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;

  @IsOptional()
  @IsEnum(WALLET_TRANSACTION_TYPES)
  type?: (typeof WALLET_TRANSACTION_TYPES)[number];

  @IsOptional()
  @IsEnum(WALLET_TRANSACTION_REASONS)
  reason?: (typeof WALLET_TRANSACTION_REASONS)[number];

  @IsOptional()
  @IsEnum(WALLET_TXN_STATUSES)
  status?: (typeof WALLET_TXN_STATUSES)[number];

  @IsOptional()
  @IsIn(["createdAt", "amount"])
  sortBy?: "createdAt" | "amount";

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
