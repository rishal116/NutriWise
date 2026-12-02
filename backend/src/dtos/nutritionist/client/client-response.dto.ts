import { ClientProgramSummaryDTO } from "./client-program-summary.dto";

export class ClientDetailsResponseDTO {
  clientId!: string;

  fullName!: string;
  email!: string;

  phone?: string;
  birthDate?: Date;
  gender?: string;
  profileImage?: string;

  programs!: ClientProgramSummaryDTO[];
}
