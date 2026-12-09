
import { Types } from "mongoose";

import {
  UserProgramDayListQueryDTO,
  UserProgramDaySort,
} from "../../../../dtos/user/program/user-program-day-list-query.dto";
import type { CursorData } from "../../../../types/cursor.types";
import { decodeCursor } from "../../../../utils/cursor.util";

export const USER_PROGRAM_DAY_SORT_FIELD_MAP: Record<
  UserProgramDaySort,
  {
    field: "dayNumber" | "createdAt";
    order: 1 | -1;
  }
> = {
  [UserProgramDaySort.DAY_ASC]: {
    field: "dayNumber",
    order: 1,
  },
  [UserProgramDaySort.DAY_DESC]: {
    field: "dayNumber",
    order: -1,
  },
  [UserProgramDaySort.NEWEST]: {
    field: "createdAt",
    order: -1,
  },
  [UserProgramDaySort.OLDEST]: {
    field: "createdAt",
    order: 1,
  },
};

export interface ProgramDayCursor {
  id: Types.ObjectId;
  value: number | Date;
}

export interface ProgramDayQueryOptions {
  limit: number;
  search?: string;
  status?: string;
  locked?: boolean;
  sort: UserProgramDaySort;
  field: "dayNumber" | "createdAt";
  order: 1 | -1;
  cursor: ProgramDayCursor | null;
}

export const buildProgramDayQueryOptions = (
  query: UserProgramDayListQueryDTO,
): ProgramDayQueryOptions => {
  const {
    limit = 12,
    search,
    status,
    locked,
    sort = UserProgramDaySort.DAY_ASC,
    cursor,
  } = query;

  const { field, order } = USER_PROGRAM_DAY_SORT_FIELD_MAP[sort];
  const cursorData: CursorData | null = cursor ? decodeCursor(cursor) : null;

  if (cursor && !cursorData) {
    throw new Error("Invalid cursor");
  }

  if (
    cursorData &&
    (cursorData.sortKey !== sort || !Types.ObjectId.isValid(cursorData.id))
  ) {
    throw new Error("Invalid cursor");
  }

  let parsedCursor: ProgramDayCursor | null = null;

  if (cursorData) {
    const value =
      field === "createdAt"
        ? new Date(cursorData.value)
        : Number(cursorData.value);

    if (
      (value instanceof Date && Number.isNaN(value.getTime())) ||
      (typeof value === "number" && !Number.isFinite(value))
    ) {
      throw new Error("Invalid cursor");
    }

    parsedCursor = {
      id: new Types.ObjectId(cursorData.id),
      value,
    };
  }

  return {
    limit: Math.min(Math.max(Math.trunc(limit), 1), 50),
    search: search?.trim() || undefined,
    status,
    locked,
    sort,
    field,
    order,
    cursor: parsedCursor,
  };
};
