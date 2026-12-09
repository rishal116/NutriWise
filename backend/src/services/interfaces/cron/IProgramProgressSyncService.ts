export interface IProgramProgressSyncService {
  synchronizeActivePrograms(): Promise<void>;
}