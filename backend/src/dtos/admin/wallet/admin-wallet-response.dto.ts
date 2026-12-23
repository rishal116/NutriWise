import type { WalletOwnerType } from "../../../constants/common/wallet.constants";
import type { Currency } from "../../../constants/common/currency.constants";

export class AdminWalletResponseDTO {
  id!: string;
  ownerId!: string;
  ownerType!: WalletOwnerType;
  availableBalance!: number;
  escrowBalance!: number;
  currency!: Currency;
  isActive!: boolean;
  lastTransactionAt!: Date | null;
  createdAt!: Date;
  updatedAt!: Date;
}
