import { Type } from "class-transformer";
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from "class-validator";

import type { MeetingStatus } from "../../../constants/common/meeting.constants";

export const MeetingSortBy = {
  SCHEDULED_AT: "scheduledAt",
  CREATED_AT: "createdAt",
} as const;

export type MeetingSortBy = (typeof MeetingSortBy)[keyof typeof MeetingSortBy];

export const MeetingSortOrder = {
  ASC: "asc",
  DESC: "desc",
} as const;

export type MeetingSortOrder =
  (typeof MeetingSortOrder)[keyof typeof MeetingSortOrder];

export class MeetingListQueryDTO {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number;

  @IsOptional()
  @IsString()
  cursor?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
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
