import { ClientProgramSummaryDTO } from "./client-program-summary.dto";

export class ClientListItemDTO {
  clientId!: string;
  fullName!: string;
  profileImage?: string;

  programs!: ClientProgramSummaryDTO[];
}
