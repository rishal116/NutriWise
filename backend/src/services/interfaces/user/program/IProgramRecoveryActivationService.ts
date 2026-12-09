import type { ClientSession } from "mongoose";

export interface IProgramRecoveryActivationService {
  activate(recoveryRequestId: string, session: ClientSession): Promise<void>;
}
