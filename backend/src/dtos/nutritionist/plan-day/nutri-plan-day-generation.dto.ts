import {
  IsMongoId,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from "class-validator";

export class GenerateNutritionistPlanDayDTO {
  @IsMongoId()
  planId!: string;

  @IsInt()
  @Min(1)
  dayNumber!: number;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  instructions?: string;
}
