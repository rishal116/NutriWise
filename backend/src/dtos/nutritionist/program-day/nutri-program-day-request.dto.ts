import { Type } from "class-transformer";
import {
  ArrayMinSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  ValidateNested,
} from "class-validator";

import {
  PROGRAM_ACTIVITY_CATEGORIES,
  type ProgramActivityCategory,
} from "../../../constants/user/program/program-activity-category.constants";

import {
  ACTIVITY_VALUE_TYPES,
  type ActivityValueType,
} from "../../../constants/user/program/activity-value-type.constants";

export class NutriProgramActivityScaleLabelDTO {
  @Type(() => Number)
  @IsInt()
  value!: number;

  @IsString()
  @MaxLength(50)
  label!: string;
}

export class NutriProgramActivityScaleConfigDTO {
  @Type(() => Number)
  @IsInt()
  min!: number;

  @Type(() => Number)
  @IsInt()
  max!: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NutriProgramActivityScaleLabelDTO)
  labels?: NutriProgramActivityScaleLabelDTO[];
}

export class NutriProgramActivityDTO {
  @IsEnum(PROGRAM_ACTIVITY_CATEGORIES)
  category!: ProgramActivityCategory;

  @IsString()
  @MaxLength(150)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  instructions?: string;

  @IsEnum(ACTIVITY_VALUE_TYPES)
  valueType!: ActivityValueType;

  @IsOptional()
  @IsNumber()
  @Min(0)
  targetValue?: number;

  @IsOptional()
  @IsString()
  @MaxLength(30)
  unit?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  estimatedDurationMinutes?: number;

  @IsOptional()
  @IsString()
  @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
  scheduledTime?: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ArrayUnique()
  @IsString({ each: true })
  @MaxLength(150, { each: true })
  options?: string[];

  @IsOptional()
  @ValidateNested()
  @Type(() => NutriProgramActivityScaleConfigDTO)
  scaleConfig?: NutriProgramActivityScaleConfigDTO;

  @IsOptional()
  @IsBoolean()
  isRequired: boolean = true;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  order!: number;
}

export class UpdateProgramDayDTO {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  objective?: string;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NutriProgramActivityDTO)
  activities?: NutriProgramActivityDTO[];
}