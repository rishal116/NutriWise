import { Types } from "mongoose";

export interface IMeetingClientOption {
  clientId: Types.ObjectId;
  fullName: string;
  email: string;
  profileImage?: string;
}