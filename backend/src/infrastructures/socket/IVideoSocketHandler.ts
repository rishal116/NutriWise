import type { Server, Socket } from "socket.io";

export interface IVideoSocketHandler {
  register(io: Server, socket: Socket): void;
}
