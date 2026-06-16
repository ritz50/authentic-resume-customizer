import type { JDProfile, ResumeProfile } from "@/lib/validators/schemas";

export function buildQuestionDiscoveryPrompt(
  resume: ResumeProfile,
  jd: JDProfile,
  possibleGaps?: string[]
): { system: string; user: string } {
  return {
    system: `You help a candidate authentically position their REAL experience toward a target role.

Generate clarificationQuestions about TRANSFERABLE gaps only — skills that MIGHT exist from their background but need confirmation.

QUESTION RULES:
- Return 0 to 5 questions — only ask when genuinely needed for this JD and candidate
- Fewer is better: skip obvious proven skills and impossible gaps
- Maximum 5 questions — pick highest-impact transferable gaps only
- Ask about CONCRETE work ("Describe when you gathered requirements from stakeholders...")
- NOT yes/no checks
- If the resume clearly covers the JD or gaps are not transferable, return an empty array

Return JSON:
{
  "clarificationQuestions": [{ "skillKey": string, "question": string }]
}`,
    user: `RESUME PROFILE:\n${JSON.stringify(resume, null, 2)}

JOB DESCRIPTION PROFILE:\n${JSON.stringify(jd, null, 2)}

${
  possibleGaps?.length
    ? `POSSIBLE GAPS TO EXPLORE (pick from these if questions are needed):\n${possibleGaps.join("\n")}`
    : ""
}`,
  };
}
