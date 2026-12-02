import { randomUUID } from "node:crypto";
import { inject, injectable } from "inversify";
import type { Server, Socket } from "socket.io";

import { TYPES } from "../../types/types";
import type { INutriMeetingService } from "../../services/interfaces/nutritionist/INutriMeetingService";
import type { IUserRepository } from "../../repositories/interfaces/user/account/IUserRepository";
import type { MeetingStatus } from "../../constants/common/meeting.constants";
import logger from "../../utils/logger";
import type { IVideoSocketHandler } from "./IVideoSocketHandler";

const ROOM_PREFIX = "video:";
const CHAT_MAX_LENGTH = 500;

interface AuthenticatedSocketData {
  user?: {
    userId: string;
  };
}

interface SocketDataContainer {
  data: unknown;
}

interface VideoCallParticipant {
  id: string;
  fullName: string;
  profileImage: string | null;
}

interface OfferPayload {
  roomId: string;
  offer: unknown;
}

interface AnswerPayload {
  roomId: string;
  answer: unknown;
}

interface IcePayload {
  roomId: string;
  candidate: unknown;
}

interface ChatPayload {
  roomId: string;
  text: unknown;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isOfferPayload = (value: unknown): value is OfferPayload =>
  isRecord(value) && typeof value.roomId === "string" && "offer" in value;

const isAnswerPayload = (value: unknown): value is AnswerPayload =>
  isRecord(value) && typeof value.roomId === "string" && "answer" in value;

const isIcePayload = (value: unknown): value is IcePayload =>
  isRecord(value) && typeof value.roomId === "string" && "candidate" in value;

const isChatPayload = (value: unknown): value is ChatPayload =>
  isRecord(value) && typeof value.roomId === "string" && "text" in value;

@injectable()
export class VideoSocketHandler implements IVideoSocketHandler {
  private readonly roomJoinLocks = new Map<string, Promise<void>>();

  constructor(
    @inject(TYPES.INutriMeetingService)
    private readonly _meetingService: INutriMeetingService,

    @inject(TYPES.IUserRepository)
    private readonly _userRepository: IUserRepository,
  ) {}

  private readonly roomName = (roomId: string): string =>
    `${ROOM_PREFIX}${roomId.trim()}`;

  private readonly isValidRoomId = (roomId: unknown): roomId is string =>
    typeof roomId === "string" && roomId.trim().length > 0;

  private readonly isMember = (
    socket: Socket,
    roomId: unknown,
  ): roomId is string =>
    this.isValidRoomId(roomId) && socket.rooms.has(this.roomName(roomId));

  private readonly getSocketUserId = (
    socket: SocketDataContainer,
  ): string | undefined => {
    const socketData = socket.data as AuthenticatedSocketData;
    return socketData.user?.userId;
  };

  private async withRoomJoinLock(
    roomId: string,
    operation: () => Promise<void>,
  ): Promise<void> {
    const previous = this.roomJoinLocks.get(roomId) ?? Promise.resolve();

    let release!: () => void;

    const current = new Promise<void>((resolve) => {
      release = resolve;
    });

    const queued = previous.then(() => current);

    this.roomJoinLocks.set(roomId, queued);

    await previous;

    try {
      await operation();
    } finally {
      release();

      if (this.roomJoinLocks.get(roomId) === queued) {
        this.roomJoinLocks.delete(roomId);
      }
    }
  }

  private async getParticipant(
    userId: string,
  ): Promise<VideoCallParticipant | null> {
    const user = await this._userRepository.findById(userId);

    if (!user || user.isBlocked || user.deletedAt) {
      return null;
    }

    return {
      id: user._id.toString(),
      fullName: user.fullName,
      profileImage: user.profileImage ?? null,
    };
  }

  private async updateMeetingStatus(
    roomId: string,
    status: MeetingStatus,
  ): Promise<void> {
    await this._meetingService.updateMeetingStatus(roomId, status);
  }

  private async handleLeave(socket: Socket, roomId: unknown): Promise<void> {
    if (!this.isMember(socket, roomId)) {
      return;
    }

    const name = this.roomName(roomId);

    await socket.leave(name);

    socket.to(name).emit("user_left");
  }

  private async handleJoin(
    io: Server,
    socket: Socket,
    roomId: unknown,
  ): Promise<void> {
    if (!this.isValidRoomId(roomId) || this.isMember(socket, roomId)) {
      return;
    }

    await this.withRoomJoinLock(roomId, async () => {
      if (this.isMember(socket, roomId)) {
        return;
      }

      const userId = this.getSocketUserId(socket);

      if (!userId) {
        socket.emit("video_room_error", {
          message: "Authentication required.",
        });
        return;
      }

      try {
        const participant = await this.getParticipant(userId);

        if (!participant) {
          socket.emit("video_room_error", {
            message: "Participant account is unavailable.",
          });
          return;
        }

        const name = this.roomName(roomId);
        const existingSockets = await io.in(name).fetchSockets();

        logger.info("Video room join received", {
          socketId: socket.id,
          roomId,
          userId: this.getSocketUserId(socket),
        });

        logger.info("Video room joined", {
          socketId: socket.id,
          roomId,
          roomSize: (await io.in(name).fetchSockets()).length,
        });

        if (existingSockets.length >= 2) {
          socket.emit("room_full");
          return;
        }

        const existingUserIds = existingSockets
          .map((roomSocket) => this.getSocketUserId(roomSocket))
          .filter((id): id is string => typeof id === "string");

        if (existingUserIds.includes(userId)) {
          socket.emit("video_room_error", {
            message: "You are already connected to this meeting.",
          });
          return;
        }

        const existingUserId = existingUserIds[0];

        let existingParticipant: VideoCallParticipant | null = null;

        if (existingUserId) {
          existingParticipant = await this.getParticipant(existingUserId);

          if (!existingParticipant) {
            socket.emit("video_room_error", {
              message: "Could not retrieve the other participant.",
            });
            return;
          }
        }

        await socket.join(name);

        socket.to(name).emit("video_participant_joined", participant);

        if (existingParticipant) {
          socket.emit("video_participant_joined", existingParticipant);
        }

        if (existingSockets.length === 0) {
          socket.emit("waiting_for_peer");
          return;
        }

        socket.emit("joined_as_second");
        socket.to(name).emit("ready_for_call");
      } catch (error: unknown) {
        logger.error("Error joining video room", {
          error,
          socketId: socket.id,
          roomId,
          userId,
        });

        socket.emit("video_room_error", {
          message: "Could not join the video room. Please try again.",
        });
      }
    });
  }

  private registerMeetingEvents(io: Server, socket: Socket): void {
    socket.on("join_video_room", (roomId: unknown) => {
      if (!this.isValidRoomId(roomId)) {
        return;
      }

      void this.handleJoin(io, socket, roomId);
    });

    socket.on("video_call_connected", async (roomId: unknown) => {
      if (!this.isMember(socket, roomId)) {
        return;
      }

      try {
        const requesterId = this.getSocketUserId(socket);

        if (!requesterId) {
          return;
        }

        await this._meetingService.updateMeetingStatus(
          roomId,
          "ongoing",
          requesterId,
        );
      } catch (error: unknown) {
        logger.error("Error starting meeting", {
          error,
          roomId,
          socketId: socket.id,
        });

        socket.emit("meeting_status_update_failed");
      }
    });

    socket.on("end_video_meeting", async (roomId: unknown) => {
      if (!this.isMember(socket, roomId)) {
        return;
      }

      try {
        await this.updateMeetingStatus(roomId, "completed");

        io.in(this.roomName(roomId)).emit("meeting_ended");
      } catch (error: unknown) {
        logger.error("Error completing meeting", {
          error,
          roomId,
          socketId: socket.id,
        });

        socket.emit("meeting_status_update_failed");
      }
    });

    socket.on("leave_video_room", (roomId: unknown) => {
      void this.handleLeave(socket, roomId);
    });

    socket.on("disconnecting", () => {
      for (const name of socket.rooms) {
        if (name.startsWith(ROOM_PREFIX)) {
          socket.to(name).emit("user_left");
        }
      }
    });
  }

  private registerSignalingEvents(io: Server, socket: Socket): void {
    socket.on("offer", (payload: unknown) => {
      if (!isOfferPayload(payload) || !this.isMember(socket, payload.roomId)) {
        return;
      }

      socket.to(this.roomName(payload.roomId)).emit("offer", {
        roomId: payload.roomId,
        offer: payload.offer,
      });
    });

    socket.on("answer", (payload: unknown) => {
      if (!isAnswerPayload(payload) || !this.isMember(socket, payload.roomId)) {
        return;
      }

      socket.to(this.roomName(payload.roomId)).emit("answer", {
        roomId: payload.roomId,
        answer: payload.answer,
      });
    });

    socket.on("ice-candidate", (payload: unknown) => {
      if (!isIcePayload(payload) || !this.isMember(socket, payload.roomId)) {
        return;
      }

      socket.to(this.roomName(payload.roomId)).emit("ice-candidate", {
        roomId: payload.roomId,
        candidate: payload.candidate,
      });
    });

    socket.on("video_chat_message", (payload: unknown) => {
      if (
        !isChatPayload(payload) ||
        !this.isMember(socket, payload.roomId) ||
        typeof payload.text !== "string"
      ) {
        return;
      }

      const trimmed = payload.text.trim().slice(0, CHAT_MAX_LENGTH);

      if (!trimmed) {
        return;
      }

      io.to(this.roomName(payload.roomId)).emit("video_chat_message", {
        id: randomUUID(),
        senderId: socket.id,
        text: trimmed,
        sentAt: new Date().toISOString(),
      });
    });
  }

  public register(io: Server, socket: Socket): void {
    this.registerMeetingEvents(io, socket);
    this.registerSignalingEvents(io, socket);
  }
}
