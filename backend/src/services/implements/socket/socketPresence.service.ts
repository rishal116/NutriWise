import { injectable } from "inversify";

import type { ISocketPresenceService } from "../../interfaces/socket/ISocketPresenceService";

@injectable()
export class SocketPresenceService implements ISocketPresenceService {
  private readonly userSocketsMap = new Map<string, Set<string>>();

  public connect(userId: string, socketId: string): boolean {
    let socketSet = this.userSocketsMap.get(userId);

    const isFirstConnection = !socketSet || socketSet.size === 0;

    if (!socketSet) {
      socketSet = new Set<string>();
      this.userSocketsMap.set(userId, socketSet);
    }

    socketSet.add(socketId);

    return isFirstConnection;
  }

  public disconnect(userId: string, socketId: string): boolean {
    const socketSet = this.userSocketsMap.get(userId);

    if (!socketSet) {
      return false;
    }

    socketSet.delete(socketId);

    if (socketSet.size === 0) {
      this.userSocketsMap.delete(userId);
      return true;
    }

    return false;
  }

  public isUserOnline(userId: string): boolean {
    return (this.userSocketsMap.get(userId)?.size ?? 0) > 0;
  }

  public getOnlineUserIds(): string[] {
    return Array.from(this.userSocketsMap.keys());
  }
}