export interface IProgramDayProgressionService {
  processActivePrograms(now: Date): Promise<void>;
}