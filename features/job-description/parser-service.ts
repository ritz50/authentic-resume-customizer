import { completeJson } from "@/lib/ai/openai-client";
import { validateJobDescriptionLength } from "@/lib/input-limits";
import { jdProfileSchema } from "@/lib/validators/schemas";
import { buildJDParserPrompt } from "@/prompts/jd-parser";

export async function parseJobDescription(rawContent: string) {
  validateJobDescriptionLength(rawContent);
  const { system, user } = buildJDParserPrompt(rawContent);
  const parsed = await completeJson({
    system,
    user,
    schema: jdProfileSchema,
    model: "parse",
  });

  return parsed;
}
