import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from "class-validator";

import {
  MAX_MEETING_DURATION,
  MIN_MEETING_DURATION,
} from "../../../constants/common/meeting.constants";

export class UpdateMeetingDTO {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(200)
  title!: string;

  @IsDateString()
  scheduledAt!: string;

  @IsInt()
  @Min(MIN_MEETING_DURATION)
  @Max(MAX_MEETING_DURATION)
  durationInMinutes!: number;
}
