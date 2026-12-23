import { inject, injectable } from "inversify";
import { Types } from "mongoose";

import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";
import { CustomError } from "../../../utils/customError";
import logger from "../../../utils/logger";
import { validateDto } from "../../../middlewares/validateDto.middleware";
import { decodeCursor } from "../../../utils/cursor.util";

import type { IAdminWalletTransactionService } from "../../interfaces/admin/IAdminWalletTransactionService";
import type { IAdminWalletTransactionRepository } from "../../../repositories/interfaces/admin/IAdminWalletTransactionRepository";

import { AdminWalletTransactionQueryDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-query.dto";
import { AdminWalletTransactionResponseDTO } from "../../../dtos/admin/wallet/admin-wallet-transaction-response.dto";
import { AdminWalletTransactionMapper } from "../../../mappers/admin/wallet/admin-wallet-transaction.mapper";
import { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";

@injectable()
export class AdminWalletTransactionService implements IAdminWalletTransactionService {
  constructor(
    @inject(TYPES.IAdminWalletTransactionRepository)
    private readonly _adminWalletTransactionRepository: IAdminWalletTransactionRepository,
  ) {}

  async getWalletTransactions(
    filters: AdminWalletTransactionQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<AdminWalletTransactionResponseDTO>> {
    const validatedFilters = await validateDto(
      AdminWalletTransactionQueryDTO,
      filters,
    );

    this.validateCursor(validatedFilters.cursor);

    logger.info(
      `Admin fetching transactions for wallet: ${validatedFilters.walletId}`,
    );

    const result =
      await this._adminWalletTransactionRepository.findAllAdminWalletTransactions(
        validatedFilters,
      );

    const items = result.items.map((transaction) =>
      AdminWalletTransactionMapper.toWalletTransactionDTO(transaction),
    );

    return new InfiniteScrollResponseDTO(
      items,
      result.nextCursor,
      result.hasMore,
    );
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
