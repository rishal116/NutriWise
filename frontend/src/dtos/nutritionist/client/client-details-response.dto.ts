import type { ClientHealthDetailsDTO } from "./client-health-details.dto";
import type { ClientProgramSummaryDTO } from "./client-program-summary.dto";

export interface ClientDetailsResponseDTO {
  clientId: string;
  fullName: string;
  email: string;

  phone?: string;
  birthDate?: string;
  gender?: string;
  profileImage?: string;

  health?: ClientHealthDetailsDTO;
  programs: ClientProgramSummaryDTO[];
}