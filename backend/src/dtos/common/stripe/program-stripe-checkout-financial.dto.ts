import type { ClientSession, Types } from "mongoose";

export interface ProcessProgramCheckoutFinancialDTO {
  checkoutSessionId: string;
  paymentIntentId: string;
  userId: Types.ObjectId;
  nutritionistId: Types.ObjectId;
  adminId: string;
  planId: Types.ObjectId;
  userProgramId: Types.ObjectId;
  planTitle: string;
  amount: number;
  amountInPaise: number;
  session: ClientSession;
}
