import OpenAI from "openai";
import type { ZodType } from "zod";
import { getOpenAIApiKey } from "@/lib/config/env";

/** parse = cheap extraction · analyze/rewrite = quality (gpt-4o) */
export type ModelTier = "parse" | "analyze" | "rewrite";

function getOpenAI() {
  return new OpenAI({ apiKey: getOpenAIApiKey() });
}

function resolveModel(tier: ModelTier): string {
  switch (tier) {
    case "parse":
      return process.env.OPENAI_MODEL_PARSE ?? "gpt-4o-mini";
    case "analyze":
      return (
        process.env.OPENAI_MODEL_ANALYZE ??
        process.env.OPENAI_MODEL ??
        "gpt-4o"
      );
    case "rewrite":
      return (
        process.env.OPENAI_MODEL_REWRITE ??
        process.env.OPENAI_MODEL ??
        "gpt-4o"
      );
  }
}

function maxTokensFor(tier: ModelTier): number {
  switch (tier) {
    case "rewrite":
      return parseInt(process.env.OPENAI_MAX_TOKENS_REWRITE ?? "8192", 10);
    case "analyze":
      return parseInt(process.env.OPENAI_MAX_TOKENS_ANALYZE ?? "6144", 10);
    default:
      return parseInt(process.env.OPENAI_MAX_TOKENS_PARSE ?? "4096", 10);
  }
}

type CompletionOptions<T> = {
  system: string;
  user: string;
  schema: ZodType<T>;
  model?: ModelTier;
};

export async function completeJson<T>({
  system,
  user,
  schema,
  model = "parse",
}: CompletionOptions<T>): Promise<T> {
  const modelName = resolveModel(model);
  const maxTokens = maxTokensFor(model);
  const openai = getOpenAI();

  const response = await openai.chat.completions.create({
    model: modelName,
    response_format: { type: "json_object" },
    max_tokens: maxTokens,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    temperature: model === "rewrite" ? 0.3 : 0.15,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("OpenAI returned empty response");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error("OpenAI returned invalid JSON");
  }

  const result = schema.safeParse(parsed);
  if (result.success) {
    return result.data;
  }

  // One repair attempt — avoids multi-round chat loops
  const repairResponse = await openai.chat.completions.create({
    model: modelName,
    response_format: { type: "json_object" },
    max_tokens: maxTokens,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
      { role: "assistant", content },
      {
        role: "user",
        content: `Return valid JSON only. Errors: ${result.error.message}`,
      },
    ],
    temperature: 0,
  });

  const repairContent = repairResponse.choices[0]?.message?.content;
  if (!repairContent) {
    throw new Error("AI response validation failed");
  }

  return schema.parse(JSON.parse(repairContent));
}
