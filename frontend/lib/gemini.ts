import { GoogleGenAI } from "@google/genai";

let aiInstance: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY || "";
    aiInstance = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

const DEFAULT_MODELS_CASCADE = [
  "gemini-3.7-flash",
  "gemini-2.5-flash",
  "gemini-3.1-flash-lite",
];

export interface GeminiGenerateOptions {
  contents: any;
  config?: any;
  models?: string[];
  maxRetriesPerModel?: number;
}

/**
 * Executes a Gemini generateContent request with multi-model fallback and backoff retries.
 * Handles 503 (Model High Demand / Unavailable), 429 (Rate Limit), and temporary network spikes.
 */
export async function generateGeminiContent(options: GeminiGenerateOptions): Promise<{ text: string; model: string }> {
  const ai = getGeminiClient();
  const modelsToTry = options.models && options.models.length > 0 ? options.models : DEFAULT_MODELS_CASCADE;
  const maxRetries = options.maxRetriesPerModel ?? 1;

  let lastError: any = null;

  for (const model of modelsToTry) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: options.contents,
          config: options.config,
        });

        const text = response.text || "";
        return { text, model };
      } catch (err: any) {
        lastError = err;
        const errMessage = String(err?.message || err?.status || err?.code || "");
        const isTransient =
          errMessage.includes("503") ||
          errMessage.includes("high demand") ||
          errMessage.includes("UNAVAILABLE") ||
          errMessage.includes("429") ||
          errMessage.includes("RESOURCE_EXHAUSTED") ||
          errMessage.includes("overloaded");

        if (isTransient && attempt < maxRetries) {
          // Exponential backoff
          const delayMs = (attempt + 1) * 600;
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          continue;
        }

        // If not transient or retries exhausted for this model, try next model in cascade
        break;
      }
    }
  }

  throw lastError || new Error("Failed to generate content across all available Gemini models");
}
