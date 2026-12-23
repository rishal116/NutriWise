import { WalletOwnerType } from "@/constants/common/wallet.constants";

export interface AdminWalletDTO {
  _id: string;
  ownerId: string;
  ownerType: WalletOwnerType;
  availableBalance: number;
  escrowBalance: number;
  currency: string;
  isActive: boolean;
  lastTransactionAt: string | null;
  createdAt: string;
  updatedAt: string;
}
