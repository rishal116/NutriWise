import { Types } from "mongoose";

import type { IClientProgramDetailsProjection } from "./clientProgramDetails.projection";

export interface IClientDetailsProjection {
  clientId: Types.ObjectId;

  fullName: string;
  email: string;
  phone?: string;
  birthDate?: Date;
  gender?: string;
  profileImage?: string;

  programs: IClientProgramDetailsProjection[];
}
