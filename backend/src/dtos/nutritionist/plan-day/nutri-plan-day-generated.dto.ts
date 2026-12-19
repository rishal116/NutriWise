import { Type } from "class-transformer";
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
  ValidateNested,
} from "class-validator";

import { PROGRAM_ACTIVITY_CATEGORIES } from "../../../constants/user/program/program-activity-category.constants";
import { ACTIVITY_VALUE_TYPES } from "../../../constants/user/program/activity-value-type.constants";

import type { ProgramActivityCategory } from "../../../constants/user/program/program-activity-category.constants";
import type { ActivityValueType } from "../../../constants/user/program/activity-value-type.constants";

export class GeneratedActivityScaleLabelDTO {
  @Type(() => Number)
  @IsInt()
  value!: number;

  @IsString()
  @MaxLength(50)
  label!: string;
}

export class GeneratedActivityScaleConfigDTO {
  @Type(() => Number)
  @IsInt()
  min!: number;

  @Type(() => Number)
  @IsInt()
  max!: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => GeneratedActivityScaleLabelDTO)
  labels?: GeneratedActivityScaleLabelDTO[];
}

export class GeneratedNutritionistPlanActivityDTO {
  @IsOptional()
  @IsIn(PROGRAM_ACTIVITY_CATEGORIES)
  category?: ProgramActivityCategory;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @IsString()
  @MaxLength(5000)
  instructions?: string;

  @IsOptional()
  @IsIn(ACTIVITY_VALUE_TYPES)
  valueType?: ActivityValueType;

  @IsOptional()
  @Type(() => Number)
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
  @IsString({ each: true })
  options?: string[];

  @IsOptional()
  @ValidateNested()
  @Type(() => GeneratedActivityScaleConfigDTO)
  scaleConfig?: GeneratedActivityScaleConfigDTO;

  @IsOptional()
  @IsBoolean()
  isRequired?: boolean;
}

export class GeneratedNutritionistPlanDayDTO {
  @IsInt()
  @Min(1)
  dayNumber!: number;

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

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => GeneratedNutritionistPlanActivityDTO)
  activities!: GeneratedNutritionistPlanActivityDTO[];
}
