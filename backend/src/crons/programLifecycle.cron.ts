import cron from "node-cron";

import logger from "../utils/logger";
import { container } from "../configs/inversify";
import { TYPES } from "../types/types";
import type { IProgramLifecycleService } from "../services/interfaces/cron/IProgramLifecycleService";

const TIME_ZONE = "Asia/Kolkata";
const CRON_EXPRESSION = "0 * * * *";

export const runProgramLifecycle = async (): Promise<void> => {
  try {
    const programLifecycleService = container.get<IProgramLifecycleService>(
      TYPES.IProgramLifecycleService,
    );

    await programLifecycleService.run();
  } catch (error: unknown) {
    logger.error("Program lifecycle processing failed", {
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

export const startProgramLifecycleCron = (): void => {
  cron.schedule(
    CRON_EXPRESSION,
    async () => {
      await runProgramLifecycle();
    },
    {
      timezone: TIME_ZONE,
    },
  );

  logger.info("Program lifecycle cron scheduled successfully", {
    interval: "Every hour",
    timezone: TIME_ZONE,
  });
};
