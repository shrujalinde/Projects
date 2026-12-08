import { GoogleGenAI } from "@google/genai";
import { requireServerEnv } from "@/lib/env";

/** Instantiate only from server-side code. Never import this from a Client Component. */
export function createGeminiClient() {
  return new GoogleGenAI({ apiKey: requireServerEnv("GEMINI_API_KEY") });
}

export function getConfiguredGeminiModel() {
  return requireServerEnv("GEMINI_MODEL");
}
