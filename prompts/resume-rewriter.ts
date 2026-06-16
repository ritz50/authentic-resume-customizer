import type {
  EvidenceCorpus,
  GapAnalysisResult,
  ResumeProfile,
} from "@/lib/validators/schemas";

export function buildResumeRewriterPrompt(
  original: ResumeProfile,
  gapAnalysis: GapAnalysisResult,
  evidence: EvidenceCorpus
): { system: string; user: string } {
  const positioning = evidence.positioningBrief;
  const candidateName = original.contact.name?.trim() || "the candidate";
  const targetRole = positioning?.targetRole ?? "the target role";
  const backgroundRole = positioning?.backgroundRole ?? "their background";

  return {
    system: `You are a senior resume strategist. Rewrite ONLY: summary, skills, tools, languages, experience (bullets only).

DO NOT MODIFY: contact, education, certifications, projects — copy exactly from original.

SUMMARY (required style):
- Write 2–4 sentences positioning toward "${targetRole}" based on real "${backgroundRole}" experience
- Do NOT use the candidate's name in the summary — their name already appears in the contact header
- Use first person ("I") or concise professional phrasing without naming the person
- Example tone: "Adept at aligning role-based needs with business priorities, with a track record of [evidence-backed strengths]. Well-positioned for ${targetRole} roles."
- NEVER invent credentials, years, or skills not supported by evidence

HARD RULES:
- NEVER invent experience, skills, metrics, tools, certifications, or responsibilities
- NEVER change job TITLES unless user explicitly confirmed in answers
- ONLY use resume content + user-confirmed Q&A answers

QUALITY:
- Strong action verbs, impact-first bullets where evidence supports metrics
- Mirror JD keywords only where evidence exists
- Reorder skills/tools to prioritize JD-relevant items (only those with evidence)

Return JSON:
{
  "content": { full resume profile — contact/education/certs/projects UNCHANGED, preserve layoutHints if present },
  "changes": [{ "section", "path", "original", "updated", "reason", "evidenceSource": "resume" | "user_response" }]
}`,
    user: `CANDIDATE: ${candidateName}
TARGET ROLE: ${targetRole}
BACKGROUND: ${backgroundRole}

POSITIONING:
${positioning ? JSON.stringify(positioning, null, 2) : "Not available"}

ORIGINAL RESUME:
${JSON.stringify(original, null, 2)}

PROVEN (use freely):
${JSON.stringify(gapAnalysis.provenSkills, null, 2)}

POSSIBLE (use only if user confirmed):
${JSON.stringify(gapAnalysis.possibleSkills, null, 2)}

USER-CONFIRMED ANSWERS:
${evidence.userAnswers.length > 0 ? evidence.userAnswers.map((a) => `- ${a.skillKey}: ${a.answer}`).join("\n") : "None"}

MISSING — DO NOT ADD:
${gapAnalysis.missingSkills.map((m) => m.skill).join(", ") || "None"}`,
  };
}
