import {
  PaymentItemType,
  PaymentMethod,
  PaymentProvider,
  PaymentStatus,
} from "@/constants/common/payment.constants";

export interface AdminPaymentDTO {
  _id: string;
  buyerId: string;
  sellerId: string | null;
  itemType: PaymentItemType;
  itemId: string;
  itemSnapshot: {
    title: string;
  };
  provider: PaymentProvider;
  paymentMethod: PaymentMethod | null;
  status: PaymentStatus;
  amount: number;
  refundedAmount: number;
  currency: string;
  createdAt: string;
}
