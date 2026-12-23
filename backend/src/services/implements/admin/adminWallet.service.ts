import { inject, injectable } from "inversify";
import { Types } from "mongoose";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";
import { CustomError } from "../../../utils/customError";
import logger from "../../../utils/logger";
import { validateDto } from "../../../middlewares/validateDto.middleware";
import { toObjectId } from "../../../utils/object-id.util";
import { decodeCursor } from "../../../utils/cursor.util";
import type { IAdminWalletService } from "../../interfaces/admin/IAdminWalletService";
import type { IAdminWalletRepository } from "../../../repositories/interfaces/admin/IAdminWalletRepository";
import { AdminWalletQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-query.dto";
import { AdminWalletResponseDTO } from "../../../dtos/admin/wallet/admin-wallet-response.dto";
import { AdminWalletMapper } from "../../../mappers/admin/wallet/admin-wallet.mapper";
import { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";

@injectable()
export class AdminWalletService implements IAdminWalletService {
  constructor(
    @inject(TYPES.IAdminWalletRepository)
    private readonly _adminWalletRepository: IAdminWalletRepository,
  ) {}

  async getWallets(
    filters: AdminWalletQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<AdminWalletResponseDTO>> {
    const validatedFilters = await validateDto(AdminWalletQueryDTO, filters);

    this.validateCursor(validatedFilters.cursor);

    logger.info("Admin fetching wallets");

    const result =
      await this._adminWalletRepository.findAllAdminWallets(validatedFilters);

    const items = result.items.map((wallet) =>
      AdminWalletMapper.toWalletDTO(wallet),
    );

    return new InfiniteScrollResponseDTO(
      items,
      result.nextCursor,
      result.hasMore,
    );
  }

  async getWalletById(walletId: string): Promise<AdminWalletResponseDTO> {
    const walletObjectId = toObjectId(walletId, "Wallet ID");

    logger.info(`Admin fetching wallet: ${walletId}`);

    const wallet = await this._adminWalletRepository.findById(walletObjectId);

    if (!wallet) {
      throw new CustomError("Wallet not found", StatusCode.NOT_FOUND);
    }

    return AdminWalletMapper.toWalletDTO(wallet);
  }

  private validateCursor(cursor?: string): void {
    if (!cursor) return;

    try {
      const decodedCursor = decodeCursor(cursor);

      if (
        !decodedCursor ||
        !decodedCursor.id ||
        !Types.ObjectId.isValid(decodedCursor.id) ||
        decodedCursor.value === undefined ||
        decodedCursor.value === null
      ) {
        throw new Error("Invalid cursor");
      }
    } catch {
      throw new CustomError(
        "Invalid pagination cursor",
        StatusCode.BAD_REQUEST,
      );
    }
  }
}
