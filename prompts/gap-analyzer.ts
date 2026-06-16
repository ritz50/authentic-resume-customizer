import type { JDProfile, ResumeProfile } from "@/lib/validators/schemas";

type UserAnswer = { skillKey: string; question: string; answer: string };

export function buildGapAnalyzerPrompt(
  resume: ResumeProfile,
  jd: JDProfile,
  userAnswers: UserAnswer[] = [],
  existingBrief?: {
    backgroundRole: string;
    targetRole: string;
    authenticAngle: string;
    bridgingNarrative: string;
  }
): { system: string; user: string } {
  return {
    system: `You are an expert career coach. Produce a FINAL gap analysis after the candidate answered discovery questions.

Compare BACKGROUND ROLE (resume titles) vs TARGET ROLE (JD).

Categorize each JD requirement:
- Category A (proven): Clear evidence in resume OR confirmed in user answers. confidence: "high"
- Category B (possible): Transferable work confirmed or partially evidenced. confidence: "medium"
- Category C (missing): No evidence even after answers. confidence: "low" — NEVER add to resume

positioningBrief — refine or confirm honest framing:
- backgroundRole, targetRole, authenticAngle, bridgingNarrative
- Use user answers to upgrade B→A only when answer provides concrete evidence

RULES:
- Never promote Category C to A or B without evidence
- Quote resume or user answer as evidence
- Do NOT suggest changing job titles to match JD
- User skipped / "not applicable" answers = no evidence for that skill

Return JSON:
{
  "positioningBrief": { "backgroundRole", "targetRole", "authenticAngle", "bridgingNarrative" },
  "provenSkills": [{ "skill", "category": "proven", "confidence": "high", "resumeEvidence", "jdRequirement", "reasoning" }],
  "possibleSkills": [{ "skill", "category": "possible", "confidence": "medium", "resumeEvidence", "jdRequirement", "reasoning" }],
  "missingSkills": [{ "skill", "category": "missing", "confidence": "low", "jdRequirement", "reasoning" }]
}`,
    user: `RESUME PROFILE:\n${JSON.stringify(resume, null, 2)}

JOB DESCRIPTION PROFILE:\n${JSON.stringify(jd, null, 2)}

${existingBrief ? `INITIAL POSITIONING BRIEF:\n${JSON.stringify(existingBrief, null, 2)}\n` : ""}
USER ANSWERS TO DISCOVERY QUESTIONS:
${
  userAnswers.length > 0
    ? userAnswers
        .map((a) => `Q (${a.skillKey}): ${a.question}\nA: ${a.answer}`)
        .join("\n\n")
    : "No discovery questions were needed."
}`,
  };
}
