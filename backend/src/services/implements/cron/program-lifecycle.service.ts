import { inject, injectable } from "inversify";
import { TYPES } from "../../../types/types";
import type { IProgramLifecycleService } from "../../interfaces/cron/IProgramLifecycleService";
import type { IProgramActivationService } from "../../interfaces/cron/IProgramActivationService";
import type { IProgramTrackingInitializationService } from "../../interfaces/cron/IProgramTrackingInitializationService";
import type { IProgramDayProgressionService } from "../../interfaces/cron/IProgramDayProgressionService";
import type { IProgramProgressSyncService } from "../../interfaces/cron/IProgramProgressSyncService";
import type { IProgramCompletionService } from "../../interfaces/cron/IProgramCompletionService";

@injectable()
export class ProgramLifecycleService implements IProgramLifecycleService {
  constructor(
    @inject(TYPES.IProgramActivationService)
    private readonly _activationService: IProgramActivationService,

    @inject(TYPES.IProgramTrackingInitializationService)
    private readonly _trackingInitializationService: IProgramTrackingInitializationService,

    @inject(TYPES.IProgramDayProgressionService)
    private readonly _dayProgressionService: IProgramDayProgressionService,

    @inject(TYPES.IProgramProgressSyncService)
    private readonly _progressSyncService: IProgramProgressSyncService,

    @inject(TYPES.IProgramCompletionService)
    private readonly _completionService: IProgramCompletionService,
  ) {}

  async run(): Promise<void> {
    const now = new Date();

    await this._activationService.activateReadyPrograms(now);

    await this._trackingInitializationService.initializeActivePrograms();

    await this._dayProgressionService.processActivePrograms(now);

    await this._progressSyncService.synchronizeActivePrograms();

    await this._completionService.completeExpiredPrograms(now);
  }
}
