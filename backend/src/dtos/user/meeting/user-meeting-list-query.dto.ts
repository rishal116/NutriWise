import { Type } from "class-transformer";
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from "class-validator";

import type { MeetingStatus } from "../../../constants/common/meeting.constants";

export enum MeetingSortBy {
  SCHEDULED_AT = "scheduledAt",
  CREATED_AT = "createdAt",
  TITLE = "title",
}

export enum MeetingSortOrder {
  ASC = "asc",
  DESC = "desc",
}

export class UserMeetingListQueryDTO {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit!: number;

  @IsOptional()
  @IsString()
  cursor?: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsIn(["scheduled", "ongoing", "completed", "cancelled"])
  status?: MeetingStatus;

  @IsOptional()
  @IsIn(Object.values(MeetingSortBy))
  sortBy?: MeetingSortBy;

  @IsOptional()
  @IsIn(Object.values(MeetingSortOrder))
  sortOrder?: MeetingSortOrder;
}