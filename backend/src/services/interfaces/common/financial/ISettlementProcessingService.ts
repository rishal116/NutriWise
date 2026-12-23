export interface ISettlementProcessingService {
  processEligibleSettlements(): Promise<void>;

  processSettlement(settlementId: string): Promise<void>;
}
