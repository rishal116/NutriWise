import { startProgramLifecycleCron } from "./programLifecycle.cron";

export const startCrons = (): void => {
  startProgramLifecycleCron();
};