import { completeJson } from "@/lib/ai/openai-client";
import { validateRewrite } from "@/lib/validators/authenticity";
import {
  rewriteResultSchema,
  resumeProfileSchema,
  type EvidenceCorpus,
  type GapAnalysisResult,
  type ResumeProfile,
} from "@/lib/validators/schemas";
import { buildResumeRewriterPrompt } from "@/prompts/resume-rewriter";

function preserveUnchangedSections(
  original: ResumeProfile,
  rewritten: ResumeProfile
): ResumeProfile {
  return {
    ...rewritten,
    contact: original.contact,
    education: original.education,
    certifications: original.certifications,
    projects: original.projects,
    layoutHints: original.layoutHints ?? rewritten.layoutHints,
  };
}

export async function rewriteResume(
  original: ResumeProfile,
  gapAnalysis: GapAnalysisResult,
  evidence: EvidenceCorpus
) {
  const { system, user } = buildResumeRewriterPrompt(
    original,
    gapAnalysis,
    evidence
  );

  const result = await completeJson({
    system,
    user,
    schema: rewriteResultSchema,
    model: "rewrite",
  });

  result.content = preserveUnchangedSections(original, result.content);

  const validation = validateRewrite(result.content, evidence);
  if (!validation.valid) {
    console.warn("Authenticity warnings:", validation.warnings);
  }

  return { ...result, validation };
}

export { resumeProfileSchema };
