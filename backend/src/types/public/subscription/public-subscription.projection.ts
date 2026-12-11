import type { Types } from "mongoose";

import type {
  BillingInterval,
  SubscriptionAudience,
} from "../../../constants/common/subscription.constants";
import { Currency } from "../../../constants/common/currency.constants";

export interface IPublicSubscriptionPlanProjection {
  _id: Types.ObjectId;
  name: string;
  slug: string;
  description: string;
  audience: SubscriptionAudience;
  billing: {
    amount: number;
    currency: Currency;
    interval: BillingInterval;
  };
  features: {
    key: string;
    enabled: boolean;
  }[];
}
