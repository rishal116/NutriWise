import type { IWallet } from "../../../models/wallet.model";
import type { AdminWalletResponseDTO } from "../../../dtos/admin/wallet/admin-wallet-response.dto";

export class AdminWalletMapper {
  static toWalletDTO(wallet: IWallet): AdminWalletResponseDTO {
    return {
      id: wallet._id.toString(),
      ownerId: wallet.ownerId.toString(),
      ownerType: wallet.ownerType,
      availableBalance: wallet.availableBalance,
      escrowBalance: wallet.escrowBalance,
      currency: wallet.currency,
      isActive: wallet.isActive,
      lastTransactionAt: wallet.lastTransactionAt ?? null,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt,
    };
  }
}
