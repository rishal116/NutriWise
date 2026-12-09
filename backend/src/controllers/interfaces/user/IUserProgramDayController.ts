import type { RequestHandler } from "express";

export interface IUserProgramDayController {
  browseProgramDays: RequestHandler;

  getDayDetails: RequestHandler;

  getProgramDaysOverview: RequestHandler;
}
