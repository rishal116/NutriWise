
import { Type } from "class-transformer";
import {
  ArrayMinSize,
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
  Validate,
  ValidateNested,
  ValidatorConstraint,
  type ValidationArguments,
  type ValidatorConstraintInterface,
} from "class-validator";

import {
  PROGRAM_ACTIVITY_CATEGORIES,
  type ProgramActivityCategory,
} from "../../../constants/user/program/program-activity-category.constants";

import {
  ACTIVITY_VALUE_TYPES,
  type ActivityValueType,
} from "../../../constants/user/program/activity-value-type.constants";

@ValidatorConstraint({ name: "isValidScaleConfig", async: false })
class IsValidScaleConfigConstraint implements ValidatorConstraintInterface {
  validate(
    value: NutritionistActivityScaleConfigDTO | undefined,
    args: ValidationArguments,
  ): boolean {
    const activity = args.object as NutritionistPlanActivityDTO;

    // Scale configuration is not allowed for other activity types.
    if (activity.valueType !== "scale") {
      return value === undefined;
    }

    // Scale activities must have a valid configuration.
    if (
      !value ||
      !Number.isInteger(value.min) ||
      !Number.isInteger(value.max) ||
      value.min >= value.max
    ) {
      return false;
    }

    const labels = value.labels ?? [];

    if (!Array.isArray(labels)) {
      return false;
    }

    const labelValues = labels.map((label) => label.value);

    // Every label value must be an integer within the configured range.
    const areLabelsValid = labels.every(
      (label) =>
        Number.isInteger(label.value) &&
        label.value >= value.min &&
        label.value <= value.max,
    );

    // Each label value must be unique.
    const areLabelValuesUnique =
      new Set(labelValues).size === labelValues.length;

    return areLabelsValid && areLabelValuesUnique;
  }

  defaultMessage(args: ValidationArguments): string {
    const activity = args.object as NutritionistPlanActivityDTO;

    if (activity.valueType !== "scale") {
      return "Scale configuration is only allowed for scale activities.";
    }

    return "Scale configuration is required. Min must be less than max, and label values must be unique integers within the configured range.";
  }
}

export class NutritionistActivityScaleLabelDTO {
  @Type(() => Number)
  @IsInt()
  value!: number;

  @IsString()
  @MaxLength(50)
  label!: string;
}

export class NutritionistActivityScaleConfigDTO {
  @Type(() => Number)
  @IsInt()
  min!: number;

  @Type(() => Number)
  @IsInt()
  max!: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NutritionistActivityScaleLabelDTO)
  labels?: NutritionistActivityScaleLabelDTO[];
}

export class NutritionistPlanActivityDTO {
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

  @ValidateNested()
  @Type(() => NutritionistActivityScaleConfigDTO)
  @Validate(IsValidScaleConfigConstraint)
  scaleConfig?: NutritionistActivityScaleConfigDTO;

  @IsOptional()
  @IsBoolean()
  isRequired: boolean = true;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  order!: number;
}

export class CreateNutritionistPlanDayDTO {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  dayNumber!: number;

  @IsString()
  @MaxLength(120)
  title!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  objective?: string;

  @IsString()
  @MaxLength(1000)
  description!: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => NutritionistPlanActivityDTO)
  activities!: NutritionistPlanActivityDTO[];
}

export class UpdateNutritionistPlanDayDTO {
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
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => NutritionistPlanActivityDTO)
  activities?: NutritionistPlanActivityDTO[];
}
