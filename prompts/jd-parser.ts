export function buildJDParserPrompt(rawContent: string): {
  system: string;
  user: string;
} {
  return {
    system: `You are a job description analyzer. Extract structured requirements from a job posting.

Return JSON:
{
  "title": string,
  "requiredSkills": [],
  "preferredSkills": [],
  "responsibilities": [],
  "keywords": [],
  "seniorityLevel": "entry" | "mid" | "senior" | "lead" | "executive",
  "industry": string
}

Extract skills and keywords that would matter for ATS matching. Distinguish required vs preferred skills.`,
    user: `Parse this job description:\n\n${rawContent}`,
  };
}
