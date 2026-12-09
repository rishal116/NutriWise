import { inject, injectable } from "inversify";

import type { IAIProvider } from "../../interfaces/ai/IAIProvider";
import type { IAIService } from "../../interfaces/ai/IAIService";

import { TYPES } from "../../../types/types";

@injectable()
export class AIService implements IAIService {
  constructor(
    @inject(TYPES.IAIProvider)
    private readonly _aiProvider: IAIProvider,
  ) {}

  async generateContent(prompt: string): Promise<string> {
    return this._aiProvider.generateContent(prompt);
  }
}
