import type { Server, Socket } from "socket.io";

import { container } from "../../configs/inversify";
import { TYPES } from "../../types/types";
import type { IVideoSocketHandler } from "./IVideoSocketHandler";

export const registerVideoSocket = (io: Server, socket: Socket): void => {
  const videoSocketHandler = container.get<IVideoSocketHandler>(
    TYPES.IVideoSocketHandler,
  );

  videoSocketHandler.register(io, socket);
};
