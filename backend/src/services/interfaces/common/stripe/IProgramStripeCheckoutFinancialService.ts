import type { Types } from "mongoose";
import type { ProcessProgramCheckoutFinancialDTO } from "../../../../dtos/common/stripe/program-stripe-checkout-financial.dto";

export interface IProgramStripeCheckoutFinancialService {
  process(data: ProcessProgramCheckoutFinancialDTO): Promise<{
    paymentId: Types.ObjectId;
    settlementId: Types.ObjectId;
  }>;
}
