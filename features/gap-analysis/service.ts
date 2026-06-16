import { completeJson } from "@/lib/ai/openai-client";
import {
  discoveryResultSchema,
  gapAnalysisFullSchema,
  type GapItem,
  type JDProfile,
  type ResumeProfile,
} from "@/lib/validators/schemas";
import { buildGapAnalyzerPrompt } from "@/prompts/gap-analyzer";
import { buildQuestionDiscoveryPrompt } from "@/prompts/question-discovery";

const MAX_QUESTIONS = 5;

export async function generateDiscoveryQuestions(
  resume: ResumeProfile,
  jd: JDProfile,
  possibleSkills: GapItem[] = []
) {
  const possibleGaps = possibleSkills.map(
    (item) => `${item.skill}: ${item.jdRequirement}`
  );

  const { system, user } = buildQuestionDiscoveryPrompt(
    resume,
    jd,
    possibleGaps
  );
  const result = await completeJson({
    system,
    user,
    schema: discoveryResultSchema,
    model: "analyze",
  });

  return {
    clarificationQuestions: result.clarificationQuestions.slice(0, MAX_QUESTIONS),
  };
}

type UserAnswer = { skillKey: string; question: string; answer: string };

export async function analyzeGapsWithAnswers(
  resume: ResumeProfile,
  jd: JDProfile,
  userAnswers: UserAnswer[] = [],
  existingBrief?: {
    backgroundRole: string;
    targetRole: string;
    authenticAngle: string;
    bridgingNarrative: string;
  }
) {
  const { system, user } = buildGapAnalyzerPrompt(
    resume,
    jd,
    userAnswers,
    existingBrief
  );
  return completeJson({
    system,
    user,
    schema: gapAnalysisFullSchema,
    model: "analyze",
  });
}
