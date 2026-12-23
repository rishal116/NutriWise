import type { ClientSession, Types } from "mongoose";

import type {
  SettlementSourceType,
  SettlementRecipientType,
} from "../../../constants/common/settlement.constants";

export interface CreateStripeSettlementDTO {
  paymentId: Types.ObjectId;
  payerId: Types.ObjectId;

  source: {
    type: SettlementSourceType;
    referenceId: Types.ObjectId;
  };

  recipient: {
    type: SettlementRecipientType;
    referenceId?: Types.ObjectId | null;
  };

  grossAmountInPaise: number;
  session: ClientSession;
}
