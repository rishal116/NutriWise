export interface IProgramActivationService {
  activateReadyPrograms(now: Date): Promise<void>;
}