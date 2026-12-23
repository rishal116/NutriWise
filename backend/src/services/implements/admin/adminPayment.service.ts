import { inject, injectable } from "inversify";
import { Types } from "mongoose";
import { TYPES } from "../../../types/types";
import { StatusCode } from "../../../enums/statusCode.enum";
import { CustomError } from "../../../utils/customError";
import logger from "../../../utils/logger";
import { validateDto } from "../../../middlewares/validateDto.middleware";
import { toObjectId } from "../../../utils/object-id.util";
import { decodeCursor } from "../../../utils/cursor.util";
import type { IAdminPaymentService } from "../../interfaces/admin/IAdminPaymentService";
import type { IAdminPaymentRepository } from "../../../repositories/interfaces/admin/IAdminPaymentRepository";
import { AdminPaymentQueryDTO } from "../../../dtos/admin/payment/admin-payment-query.dto";
import { AdminPaymentResponseDTO } from "../../../dtos/admin/payment/admin-payment-response.dto";
import { AdminPaymentStatisticsResponseDTO } from "../../../dtos/admin/payment/admin-payment-statistics-response.dto";
import { AdminPaymentMapper } from "../../../mappers/admin/payment/admin-payment.mapper";
import { InfiniteScrollResponseDTO } from "../../../dtos/common/infinite-scroll-response.dto";

@injectable()
export class AdminPaymentService implements IAdminPaymentService {
  constructor(
    @inject(TYPES.IAdminPaymentRepository)
    private readonly _adminPaymentRepository: IAdminPaymentRepository,
  ) {}

  async getPayments(
    filters: AdminPaymentQueryDTO,
  ): Promise<InfiniteScrollResponseDTO<AdminPaymentResponseDTO>> {
    const validatedFilters = await validateDto(AdminPaymentQueryDTO, filters);

    this.validateCursor(validatedFilters.cursor);

    logger.info("Admin fetching payments");

    const result =
      await this._adminPaymentRepository.findAllAdminPayments(validatedFilters);

    const items = result.items.map((payment) =>
      AdminPaymentMapper.toPaymentDTO(payment),
    );

    return new InfiniteScrollResponseDTO(
      items,
      result.nextCursor,
      result.hasMore,
    );
  }

  async getPaymentById(paymentId: string): Promise<AdminPaymentResponseDTO> {
    const paymentObjectId = toObjectId(paymentId, "Payment ID");

    logger.info(`Admin fetching payment: ${paymentId}`);

    const payment =
      await this._adminPaymentRepository.findById(paymentObjectId);

    if (!payment) {
      throw new CustomError("Payment not found", StatusCode.NOT_FOUND);
    }

    return AdminPaymentMapper.toPaymentDTO(payment);
  }

  async getPaymentStatistics(): Promise<AdminPaymentStatisticsResponseDTO> {
    logger.info("Admin fetching payment statistics");

    const statistics =
      await this._adminPaymentRepository.getAdminPaymentStatistics();

    return AdminPaymentMapper.toPaymentStatisticsDTO(statistics);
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
