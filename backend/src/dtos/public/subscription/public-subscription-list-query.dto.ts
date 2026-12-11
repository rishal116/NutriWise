import { IsIn } from "class-validator";

import {
  SUBSCRIPTION_AUDIENCES,
  type SubscriptionAudience,
} from "../../../constants/common/subscription.constants";

export class GetPublicSubscriptionPlansQueryDTO {
  @IsIn(SUBSCRIPTION_AUDIENCES)
  audience!: SubscriptionAudience;
}