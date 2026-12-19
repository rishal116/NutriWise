import type { RequestHandler } from "express";

export interface INutriProgramProgressController {
  getProgramOverview: RequestHandler;

  getProgramDays: RequestHandler;

  getDayActivityResults: RequestHandler;
}
