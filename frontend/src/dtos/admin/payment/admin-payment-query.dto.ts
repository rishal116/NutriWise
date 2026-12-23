import {
  PaymentItemType,
  PaymentMethod,
  PaymentProvider,
  PaymentStatus,
} from "@/constants/common/payment.constants";

export interface AdminPaymentQueryDTO {
  search?: string;
  status?: PaymentStatus;
  provider?: PaymentProvider;
  paymentMethod?: PaymentMethod;
  itemType?: PaymentItemType;
  startDate?: string;
  endDate?: string;
  sortBy?: "createdAt" | "updatedAt" | "amount";
  sortOrder?: "asc" | "desc";
  cursor?: string;
  limit?: number;
}
