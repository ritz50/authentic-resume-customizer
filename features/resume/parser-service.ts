import { completeJson } from "@/lib/ai/openai-client";
import { validateResumeTextLength } from "@/lib/input-limits";
import { resumeProfileSchema } from "@/lib/validators/schemas";
import { buildResumeParserPrompt } from "@/prompts/resume-parser";
import { extractTextFromFile } from "./text-extractor";

export async function parseResumeFile(buffer: Buffer, mimeType: string) {
  const rawText = await extractTextFromFile(buffer, mimeType);
  if (!rawText.trim()) {
    throw new Error("Could not extract text from resume file");
  }

  validateResumeTextLength(rawText);

  const { system, user } = buildResumeParserPrompt(rawText);
  const parsed = await completeJson({
    system,
    user,
    schema: resumeProfileSchema,
    model: "parse",
  });

  return { rawText, profile: parsed };
}
