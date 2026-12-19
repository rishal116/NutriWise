import type { RequestHandler } from "express";

export interface IUserActivityTrackingController {
  startActivity: RequestHandler;

  updateActivity: RequestHandler;

  uploadActivityPhoto: RequestHandler;

  skipActivity: RequestHandler;

  getActivityTracking: RequestHandler;

  getDayActivityTracking: RequestHandler;
}
