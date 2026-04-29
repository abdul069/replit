import Anthropic from "@anthropic-ai/sdk";

let cached: Anthropic | null = null;

export function getClaudeClient(): Anthropic {
  if (cached) return cached;
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY is niet ingesteld");
  }
  cached = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  return cached;
}

export const CLAUDE_MODEL = "claude-sonnet-4-6" as const;
