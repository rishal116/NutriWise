import type {
  BillingInterval,
  SubscriptionAudience,
} from "@/constants/common/subscription.constants";

import type { Currency } from "@/constants/common/currency.constants";

export interface PublicSubscriptionPlanResponseDTO {
  id: string;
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

export type PublicSubscriptionPlanDetailsResponseDTO =
  PublicSubscriptionPlanResponseDTO;
