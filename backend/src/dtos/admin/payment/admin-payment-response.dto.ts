import type {
  PaymentItemType,
  PaymentMethod,
  PaymentProvider,
  PaymentStatus,
} from "../../../constants/common/payment.constants";
import type { Currency } from "../../../constants/common/currency.constants";

export class AdminPaymentResponseDTO {
  id!: string;
  buyerId!: string;
  sellerId!: string | null;
  itemType!: PaymentItemType;
  itemId!: string;

  itemSnapshot!: {
    title: string;
  };

  provider!: PaymentProvider;
  paymentMethod!: PaymentMethod | null;
  status!: PaymentStatus;
  amount!: number;
  refundedAmount!: number;
  currency!: Currency;
  createdAt!: Date;
}
