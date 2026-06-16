import type {
  EvidenceCorpus,
  GapAnalysisResult,
  ResumeProfile,
} from "@/lib/validators/schemas";

function deriveExperienceYears(original: ResumeProfile): string | null {
  const yearMatches = [
    ...(original.summary?.match(/\b\d+\+?\s*years?\b/gi) ?? []),
    ...original.experience.flatMap((exp) => [
      ...(exp.bullets.join(" ").match(/\b\d+\+?\s*years?\b/gi) ?? []),
    ]),
  ];
  return yearMatches[0] ?? null;
}

export function buildResumeRewriterPrompt(
  original: ResumeProfile,
  gapAnalysis: GapAnalysisResult,
  evidence: EvidenceCorpus
): { system: string; user: string } {
  const positioning = evidence.positioningBrief;
  const jd = evidence.jdProfile;
  const targetRole =
    positioning?.targetRole ?? jd?.title ?? "the target role";
  const backgroundRole = positioning?.backgroundRole ?? "their background";
  const originalSummary = original.summary?.trim() || "(no summary in original)";
  const statedYears = deriveExperienceYears(original);

  return {
    system: `You are a senior resume strategist. Rewrite ONLY: summary, skills, tools, languages, experience (bullets only).

DO NOT MODIFY: contact, education, certifications, projects — copy exactly from original.

SUMMARY — MOST IMPORTANT (read ORIGINAL SUMMARY first):
Your job is to produce a REFINED version of the candidate's existing summary — same voice and professional style, not a generic replacement.

MUST INCLUDE (only when supported by resume or user answers):
1. Years of experience — use the exact figure from the original summary or experience if stated${statedYears ? ` (e.g. "${statedYears}")` : ""}; never invent a number
2. Core domains/industries and professional identity from their real background (titles, sectors, specialties in experience)
3. Their proven strengths — drawn from PROVEN skills and strongest resume evidence
4. Impact they can deliver — specific outcomes, scale, or value already demonstrated (metrics, rollouts, users, teams) that matter for the target role

STYLE RULES:
- Match the ORIGINAL SUMMARY's tone, sentence length, and structure (e.g. if original opens with "X professional with N years…", keep that pattern)
- Do NOT use the candidate's name — it appears in the contact header
- Write 3–5 sentences, similar density to the original — not a short tagline
- Weave in JD-relevant keywords ONLY where PROVEN evidence exists
- Orient toward "${targetRole}" by emphasizing transferable strengths — do NOT claim they already hold that title

FORBIDDEN in summary:
- Generic filler with no resume backing ("adept at aligning role-based needs with business priorities", "well-positioned for X roles" without substance)
- Invented years, skills, tools, certifications, or employers
- Aspirational claims not supported by experience or user answers
- Replacing rich original content with vague transition language

HARD RULES (all sections):
- NEVER invent experience, skills, metrics, tools, certifications, or responsibilities
- NEVER change job TITLES unless user explicitly confirmed in answers
- ONLY use resume content + user-confirmed Q&A answers

EXPERIENCE BULLETS:
- Strong action verbs, impact-first where evidence supports metrics
- Mirror JD keywords only where evidence exists
- Reorder skills/tools to prioritize JD-relevant items (only those with evidence)

Return JSON:
{
  "content": { full resume profile — contact/education/certs/projects UNCHANGED, preserve layoutHints if present },
  "changes": [{ "section", "path", "original", "updated", "reason", "evidenceSource": "resume" | "user_response" }]
}`,
    user: `TARGET ROLE: ${targetRole}
BACKGROUND: ${backgroundRole}

ORIGINAL SUMMARY (style template — refine this, do not discard its substance):
"""
${originalSummary}
"""

JOB DESCRIPTION PROFILE:
${jd ? JSON.stringify(jd, null, 2) : "Not available"}

POSITIONING:
${positioning ? JSON.stringify(positioning, null, 2) : "Not available"}

FULL ORIGINAL RESUME:
${JSON.stringify(original, null, 2)}

PROVEN STRENGTHS (prioritize in summary):
${JSON.stringify(gapAnalysis.provenSkills, null, 2)}

POSSIBLE (summary only if user confirmed):
${JSON.stringify(gapAnalysis.possibleSkills, null, 2)}

USER-CONFIRMED ANSWERS:
${evidence.userAnswers.length > 0 ? evidence.userAnswers.map((a) => `- ${a.skillKey}: ${a.answer}`).join("\n") : "None"}

MISSING — DO NOT ADD:
${gapAnalysis.missingSkills.map((m) => m.skill).join(", ") || "None"}`,
  };
}
