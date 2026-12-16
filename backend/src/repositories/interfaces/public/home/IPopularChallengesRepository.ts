import type { PublicHomeChallenge } from "../../../../types/public/home/public-home-challenge.type";

export interface IPopularChallengesRepository {
  findPopularChallenges(): Promise<PublicHomeChallenge[]>;
}