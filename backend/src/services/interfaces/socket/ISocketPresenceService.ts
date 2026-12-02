export interface ISocketPresenceService {
  connect(userId: string, socketId: string): boolean;
  disconnect(userId: string, socketId: string): boolean;
  isUserOnline(userId: string): boolean;
  getOnlineUserIds(): string[];
}