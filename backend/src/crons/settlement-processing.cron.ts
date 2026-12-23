import cron from "node-cron";

import logger from "../utils/logger";
import { container } from "../configs/inversify";
import { TYPES } from "../types/types";
import type { ISettlementProcessingService } from "../services/interfaces/common/financial/ISettlementProcessingService";

const TIME_ZONE = "Asia/Kolkata";
const CRON_EXPRESSION = "0 * * * *";

export const runSettlementProcessing = async (): Promise<void> => {
  try {
    const settlementProcessingService =
      container.get<ISettlementProcessingService>(
        TYPES.ISettlementProcessingService,
      );

    await settlementProcessingService.processEligibleSettlements();
  } catch (error: unknown) {
    logger.error("Settlement processing failed", {
      error:
        error instanceof Error
          ? {
              name: error.name,
              message: error.message,
              stack: error.stack,
            }
          : String(error),
    });
  }
};

export const startSettlementProcessingCron = (): void => {
  cron.schedule(
    CRON_EXPRESSION,
    async () => {
      await runSettlementProcessing();
    },
    {
      timezone: TIME_ZONE,
    },
  );

  logger.info("Settlement processing cron scheduled successfully", {
    interval: "Every hour",
    timezone: TIME_ZONE,
  });
};
