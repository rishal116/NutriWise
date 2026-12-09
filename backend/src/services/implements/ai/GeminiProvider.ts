import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { injectable } from "inversify";

import type { IAIProvider } from "../../interfaces/ai/IAIProvider";

import logger from "../../../utils/logger";

@injectable()
export class GeminiProvider implements IAIProvider {
  private readonly _client: GoogleGenAI;
  private readonly _model: string;

  constructor() {
    const { GEMINI_API_KEY, GEMINI_MODEL } = process.env;

    if (!GEMINI_API_KEY || !GEMINI_MODEL) {
      throw new Error(
        "Gemini configuration is missing. Check GEMINI_API_KEY and GEMINI_MODEL.",
      );
    }

    this._client = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
    });

    this._model = GEMINI_MODEL;
  }

  async generateContent(prompt: string): Promise<string> {
    const startTime = performance.now();

    try {
      const response = await this._client.models.generateContent({
        model: this._model,
        contents: prompt,
        config: {
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.LOW,
          },
          httpOptions: {
            timeout: 30_000,
            retryOptions: {
              attempts: 3,
              initialDelay: 1,
              maxDelay: 4,
              expBase: 2,
              jitter: 0.2,
              httpStatusCodes: [408, 429, 500, 502, 503, 504],
            },
          },
        },
      });

      const generatedText = response.text?.trim();

      if (!generatedText) {
        throw new Error("Gemini returned an empty response.");
      }

      const duration = ((performance.now() - startTime) / 1000).toFixed(2);

      logger.info("Gemini content generated successfully", {
        model: this._model,
        duration: `${duration}s`,
      });

      return generatedText;
    } catch (error) {
      const duration = ((performance.now() - startTime) / 1000).toFixed(2);

      logger.error("Gemini content generation failed", {
        model: this._model,
        duration: `${duration}s`,
        error: error instanceof Error ? error.message : String(error),
      });

      throw error;
    }
  }
}
