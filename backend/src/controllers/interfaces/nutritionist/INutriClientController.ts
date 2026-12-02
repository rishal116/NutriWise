import type { RequestHandler } from "express";

export interface INutriClientController {
  getClients: RequestHandler;
  getClientDetails: RequestHandler;
  getMeetingEligibleClients: RequestHandler;
  getClientProgramHealth: RequestHandler;
}