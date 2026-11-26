import { parseReel } from "./parse";
import type { Analysis, ReelInput } from "./types";

/**
 * The one place that decides HOW a reel gets understood.
 *
 * Today: the free caption parser (no key, no cost).
 * Later: when an AI key is added, branch here, e.g.
 *   if (process.env.ANTHROPIC_API_KEY) return analyzeWithClaude(input)
 *   if (process.env.GEMINI_API_KEY) return analyzeWithGemini(input)
 * The screens don't change, because every engine returns the same `Analysis`.
 */
export async function analyzeReel(input: ReelInput): Promise<Analysis> {
  return parseReel(input);
}
