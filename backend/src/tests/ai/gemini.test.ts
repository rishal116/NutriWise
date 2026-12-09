import "dotenv/config";

import { GeminiProvider } from "../../services/implements/ai/GeminiProvider";

async function testGemini(): Promise<void> {
  try {
    const provider = new GeminiProvider();

    const response = await provider.generateContent(
      "Explain SOLID principles in five short bullet points.",
    );

    console.log("Gemini response:", response);
  } catch (error) {
    console.error("Gemini integration failed:", error);
  }
}

void testGemini();
