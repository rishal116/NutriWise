import { WalletOwnerType } from "@/constants/common/wallet.constants";

export interface AdminWalletQueryDTO {
  search?: string;
  ownerType?: WalletOwnerType;
  isActive?: boolean;
  sortBy?: "createdAt" | "updatedAt" | "availableBalance" | "escrowBalance";
  sortOrder?: "asc" | "desc";
  cursor?: string;
  limit?: number;
}
