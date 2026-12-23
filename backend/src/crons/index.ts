import { startProgramLifecycleCron } from "./programLifecycle.cron";
import { startSettlementProcessingCron } from "./settlement-processing.cron";

export const startCrons = (): void => {
  startProgramLifecycleCron();
  startSettlementProcessingCron();
};
