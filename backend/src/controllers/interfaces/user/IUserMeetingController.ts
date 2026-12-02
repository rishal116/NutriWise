import type { RequestHandler } from "express";

export interface IUserMeetingController {
  getMeetings: RequestHandler;
  getMeetingDetails: RequestHandler;
  cancelMeeting: RequestHandler;
}
