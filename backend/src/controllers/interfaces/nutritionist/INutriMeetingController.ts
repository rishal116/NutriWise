import type { RequestHandler } from "express";

export interface INutriMeetingController {
  getMeetings: RequestHandler;

  getMeetingDetails: RequestHandler;

  createMeeting: RequestHandler;

  updateMeetingStatus: RequestHandler;

  cancelMeeting: RequestHandler;

  updateMeeting: RequestHandler;
}
