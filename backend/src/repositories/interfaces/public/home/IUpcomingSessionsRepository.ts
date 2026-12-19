import type { PublicHomeSession } from "../../../../types/public/home/public-home-session.type";

export interface IUpcomingSessionsRepository {
  findUpcomingSessions(): Promise<PublicHomeSession[]>;
}