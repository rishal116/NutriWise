import type { PublicHomeResource } from "../../../../types/public/home/public-home-resource.type";

export interface ILatestResourcesRepository {
  findLatestResources(): Promise<PublicHomeResource[]>;
}