import {
  IsArray,
  ArrayMinSize,
  IsOptional,
  IsString,
  IsInt,
  Min,
  Max,
  IsDate,
  IsBoolean,
  IsEnum,
  MaxLength,
  MinLength,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";

import type { NutritionistFiles } from "../../../types/nutritionist-files.type";
import { SPECIALIZATIONS } from "../../../constants/nutritionist/profile/specialization.constants";
import { LANGUAGES } from "../../../constants/nutritionist/profile/language.constants";

export class QualificationDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  degree!: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  fieldOfStudy?: string;

  @IsString()
  @MinLength(2)
  @MaxLength(200)
  institution!: string;

  @Type(() => Number)
  @IsInt()
  @Min(1900)
  @Max(new Date().getFullYear())
  year!: number;
}

export class ExperienceDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  role!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(200)
  organization!: string;

  @Type(() => Date)
  @IsDate()
  startDate!: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  endDate?: Date;

  @IsBoolean()
  isCurrent!: boolean;
}

export class CertificationDto {
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name!: string;

  @IsString()
  @MinLength(2)
  @MaxLength(200)
  issuedBy!: string;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  issuedAt?: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  expiresAt?: Date;

  @IsOptional()
  @IsString()
  certificateUrl?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  fileIndex?: number;
}

export class NutritionistFormDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => QualificationDto)
  qualifications!: QualificationDto[];

  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(SPECIALIZATIONS, { each: true })
  specializations!: (typeof SPECIALIZATIONS)[number][];

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ExperienceDto)
  experiences!: ExperienceDto[];

  @IsArray()
  @ArrayMinSize(1)
  @IsEnum(LANGUAGES, { each: true })
  languages!: (typeof LANGUAGES)[number][];

  @IsOptional()
  @IsString()
  @MaxLength(500)
  bio?: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CertificationDto)
  certifications: CertificationDto[] = [];
}

export interface SubmitNutritionistApplicationDto {
  userId: string;
  body: Record<string, string>;
  files?: NutritionistFiles;
}
