import { Types } from "mongoose";

import { CustomError } from "./customError";
import { StatusCode } from "../enums/statusCode.enum";

export const getAdminId = (): string => {
  const adminId = process.env.ADMIN_ID;

  if (!adminId || !Types.ObjectId.isValid(adminId)) {
    throw new CustomError(
      "Admin wallet configuration is invalid.",
      StatusCode.INTERNAL_SERVER_ERROR,
    );
  }

  return adminId;
};
