import type { ClientProgramSummaryDTO } from "./client-program-summary.dto";

export interface ClientListItemDTO {
  clientId: string;
  fullName: string;
  profileImage?: string;

  programs: ClientProgramSummaryDTO[];
}