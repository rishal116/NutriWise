import type { Types } from "mongoose";

import type { CreateStripeSettlementDTO } from "../../../dtos/common/stripe/stripe-settlement.dto";

export interface IStripeSettlementService {
  createInitialSettlement(
    data: CreateStripeSettlementDTO,
  ): Promise<Types.ObjectId>;
}
