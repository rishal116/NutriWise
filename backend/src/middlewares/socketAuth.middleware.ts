import jwt, { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import type { Socket } from "socket.io";

import { jwtConfig } from "../configs/jwt.config";
import type { UserRole } from "../enums/user.enum";

interface JwtPayload {
  userId: string;
  activeRole: UserRole;
}

export const socketAuthMiddleware = (
  socket: Socket,
  next: (error?: Error) => void,
): void => {
  try {
    const accessToken = socket.handshake.auth?.accessToken;

    if (typeof accessToken !== "string" || !accessToken) {
      next(new Error("ACCESS_TOKEN_MISSING"));
      return;
    }

    const decoded = jwt.verify(
      accessToken,
      jwtConfig.accessToken.secret,
    ) as JwtPayload;

    socket.data.user = {
      userId: decoded.userId,
      activeRole: decoded.activeRole,
    };

    next();
  } catch (error: unknown) {
    if (error instanceof TokenExpiredError) {
      next(new Error("ACCESS_TOKEN_EXPIRED"));
      return;
    }

    if (error instanceof JsonWebTokenError) {
      next(new Error("INVALID_TOKEN"));
      return;
    }

    next(new Error("SOCKET_AUTH_FAILED"));
  }
};
