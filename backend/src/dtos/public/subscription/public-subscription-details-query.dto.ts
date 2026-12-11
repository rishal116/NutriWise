import { IsIn, IsString, Matches, MaxLength } from "class-validator";

import {
  SUBSCRIPTION_AUDIENCES,
  type SubscriptionAudience,
} from "../../../constants/common/subscription.constants";

export class GetPublicSubscriptionPlanDetailsQueryDTO {
  @IsIn(SUBSCRIPTION_AUDIENCES)
  audience!: SubscriptionAudience;

  @IsString()
  @MaxLength(100)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: "Invalid subscription plan slug",
  })
  slug!: string;
}