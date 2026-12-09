export interface IProgramCompletionService {
  completeExpiredPrograms(now: Date): Promise<void>;
}