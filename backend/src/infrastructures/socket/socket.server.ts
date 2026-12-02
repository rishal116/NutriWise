import type { Server as HTTPServer } from "node:http";
import { Server, type Socket } from "socket.io";

import { socketAuthMiddleware } from "../../middlewares/socketAuth.middleware";
import { registerChatSocket } from "./chat.socket";
import { registerVideoSocket } from "./video.socket";
import logger from "../../utils/logger";

let io: Server;

export const initializeSocket = (server: HTTPServer): Server => {
  io = new Server(server, {
    cors: {
      origin: process.env.FRONTEND_URL,
      credentials: true,
    },
  });

  io.use(socketAuthMiddleware);

  io.on("connection", (socket: Socket) => {
    const userId = socket.data.user.userId;
    console.log(userId);

    logger.info("Socket client connected", {
      socketId: socket.id,
      userId,
    });

    try {
      registerChatSocket(io, socket);
      registerVideoSocket(io, socket);

      logger.info("Socket event handlers registered", {
        socketId: socket.id,
        userId,
      });
    } catch (error: unknown) {
      logger.error("Socket event handler registration failed", {
        error: getErrorDetails(error),
        socketId: socket.id,
        userId,
      });

      socket.disconnect(true);
      return;
    }

    socket.on("disconnect", (reason: string) => {
      logger.info("Socket client disconnected", {
        socketId: socket.id,
        userId,
        reason,
      });
    });
  });

  return io;
};

export const getIO = (): Server => {
  if (!io) {
    throw new Error("Socket not initialized");
  }

  return io;
};

export const getOnlineUserIds = (): string[] => {
  if (!io) {
    throw new Error("Socket not initialized");
  }

  const onlineUserIds = new Set<string>();

  for (const socket of io.sockets.sockets.values()) {
    const userId = socket.data.user?.userId as string | undefined;

    if (userId) {
      onlineUserIds.add(userId);
    }
  }

  return Array.from(onlineUserIds);
};

const getErrorDetails = (error: unknown): unknown => {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  }

  if (typeof error === "object" && error !== null) {
    return {
      ...error,
      message: Reflect.get(error, "message"),
      stack: Reflect.get(error, "stack"),
    };
  }

  return error;
};
