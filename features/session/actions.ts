"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { validateJobDescriptionLength } from "@/lib/input-limits";
import { getFileStorage } from "@/lib/storage/file-storage";
import {
  gapAnalysisResultSchema,
  positioningBriefSchema,
  resumeProfileSchema,
  type EvidenceCorpus,
  type GapAnalysisResult,
  type ResumeProfile,
} from "@/lib/validators/schemas";
import { parseResumeFile } from "@/features/resume/parser-service";
import {
  ALLOWED_MIME_TYPES,
  MAX_FILE_SIZE,
} from "@/features/resume/text-extractor";
import { parseJobDescription } from "@/features/job-description/parser-service";
import {
  analyzeGapsWithAnswers,
  generateDiscoveryQuestions,
} from "@/features/gap-analysis/service";
import { rewriteResume } from "@/features/customization/rewriter-service";
import { exportToPdf } from "@/features/export/export-service";
import { v4 as uuidv4 } from "uuid";

async function getSession(sessionId: string) {
  const session = await prisma.customizationSession.findUnique({
    where: { id: sessionId },
    include: {
      resume: true,
      jobDescription: true,
      gapAnalysis: { include: { questions: { orderBy: { createdAt: "asc" } } } },
      customizedResumes: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  if (!session) {
    throw new Error("Session not found");
  }

  return session;
}

async function runAndSaveGapAnalysis(
  sessionId: string,
  userAnswers: Array<{ skillKey: string; question: string; answer: string }>
) {
  const session = await getSession(sessionId);
  const original = resumeProfileSchema.parse(session.resume.parsedContent);
  const jdProfile = session.jobDescription.parsedData as Parameters<
    typeof analyzeGapsWithAnswers
  >[1];

  const existingBrief = session.gapAnalysis?.positioningBrief
    ? positioningBriefSchema.parse(session.gapAnalysis.positioningBrief)
    : undefined;

  const gapResult = await analyzeGapsWithAnswers(
    original,
    jdProfile,
    userAnswers,
    existingBrief
  );

  await prisma.gapAnalysis.update({
    where: { sessionId },
    data: {
      provenSkills: gapResult.provenSkills,
      possibleSkills: gapResult.possibleSkills,
      missingSkills: gapResult.missingSkills,
      positioningBrief: gapResult.positioningBrief,
    },
  });

  await prisma.customizationSession.update({
    where: { id: sessionId },
    data: { status: "ANALYZED" },
  });

  return gapResult;
}

export async function createCustomizationSession(formData: FormData) {
  const file = formData.get("resume") as File | null;
  const jdContent = formData.get("jobDescription") as string | null;

  if (!file || !jdContent?.trim()) {
    throw new Error("Resume file and job description are required");
  }

  validateJobDescriptionLength(jdContent.trim());

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File size must be under 5MB");
  }

  if (!ALLOWED_MIME_TYPES.includes(file.type as (typeof ALLOWED_MIME_TYPES)[number])) {
    throw new Error("Only PDF and DOCX files are supported");
  }

  const sessionFolder = uuidv4();
  const buffer = Buffer.from(await file.arrayBuffer());
  const storage = getFileStorage();
  const { filePath } = await storage.save(buffer, file.name, sessionFolder);

  const [{ profile }, jdProfile] = await Promise.all([
    parseResumeFile(buffer, file.type),
    parseJobDescription(jdContent.trim()),
  ]);

  const gapResult = await analyzeGapsWithAnswers(profile, jdProfile, []);
  const discovery = await generateDiscoveryQuestions(
    profile,
    jdProfile,
    gapResult.possibleSkills
  );
  const questions = discovery.clarificationQuestions;

  const resume = await prisma.resume.create({
    data: {
      originalFilePath: filePath,
      originalFileName: file.name,
      mimeType: file.type,
      parsedContent: profile,
    },
  });

  const jobDescription = await prisma.jobDescription.create({
    data: {
      rawContent: jdContent.trim(),
      parsedData: jdProfile,
    },
  });

  const session = await prisma.customizationSession.create({
    data: {
      resumeId: resume.id,
      jdId: jobDescription.id,
      status: questions.length > 0 ? "QUESTIONING" : "ANALYZED",
      gapAnalysis: {
        create: {
          provenSkills: gapResult.provenSkills,
          possibleSkills: gapResult.possibleSkills,
          missingSkills: gapResult.missingSkills,
          positioningBrief: gapResult.positioningBrief,
          questions: {
            create: questions.map((q) => ({
              skillKey: q.skillKey,
              question: q.question,
            })),
          },
        },
      },
    },
  });

  redirect(`/customize/${session.id}/gap-analysis`);
}

export async function getSessionData(sessionId: string) {
  return getSession(sessionId);
}

export async function continueFromGapAnalysis(sessionId: string) {
  const session = await getSession(sessionId);

  const pending =
    session.gapAnalysis?.questions.filter((q) => q.status === "PENDING") ?? [];

  if (pending.length > 0) {
    redirect(`/customize/${sessionId}/questions`);
  }

  redirect(`/customize/${sessionId}/builder`);
}

export async function saveAllQuestionAnswers(
  sessionId: string,
  answers: Array<{ questionId: string; answer: string; skipped: boolean }>
) {
  const session = await getSession(sessionId);

  if (!session.gapAnalysis) {
    throw new Error("Gap analysis not found");
  }

  const userAnswers: Array<{
    skillKey: string;
    question: string;
    answer: string;
  }> = [];

  for (const item of answers) {
    const question = session.gapAnalysis.questions.find(
      (q) => q.id === item.questionId
    );
    if (!question) continue;

    const answerText = item.skipped ? "Not applicable" : item.answer;

    await prisma.question.update({
      where: { id: item.questionId },
      data: {
        answer: answerText,
        status: item.skipped ? "SKIPPED" : "ANSWERED",
      },
    });

    if (!item.skipped && item.answer.trim()) {
      userAnswers.push({
        skillKey: question.skillKey,
        question: question.question,
        answer: item.answer.trim(),
      });
    }
  }

  await runAndSaveGapAnalysis(sessionId, userAnswers);

  revalidatePath(`/customize/${sessionId}/builder`);
  redirect(`/customize/${sessionId}/builder`);
}

export async function generateCustomizedResume(sessionId: string) {
  const session = await getSession(sessionId);

  const original = resumeProfileSchema.parse(session.resume.parsedContent);
  const jdProfile = session.jobDescription.parsedData as Parameters<
    typeof analyzeGapsWithAnswers
  >[1];

  const gapAnalysis: GapAnalysisResult = {
    provenSkills: gapAnalysisResultSchema.shape.provenSkills.parse(
      session.gapAnalysis?.provenSkills ?? []
    ),
    possibleSkills: gapAnalysisResultSchema.shape.possibleSkills.parse(
      session.gapAnalysis?.possibleSkills ?? []
    ),
    missingSkills: gapAnalysisResultSchema.shape.missingSkills.parse(
      session.gapAnalysis?.missingSkills ?? []
    ),
  };

  const positioningBrief = session.gapAnalysis?.positioningBrief
    ? positioningBriefSchema.parse(session.gapAnalysis.positioningBrief)
    : undefined;

  const answeredQuestions =
    session.gapAnalysis?.questions.filter(
      (q) => q.status === "ANSWERED" && q.answer
    ) ?? [];

  const userAnswers = answeredQuestions.map((q) => ({
    skillKey: q.skillKey,
    question: q.question,
    answer: q.answer!,
  }));

  const evidence: EvidenceCorpus = {
    resumeText: JSON.stringify(original),
    resumeProfile: original,
    positioningBrief,
    jdProfile,
    userAnswers,
  };

  const result = await rewriteResume(original, gapAnalysis, evidence);

  const customizedGap = await analyzeGapsWithAnswers(
    result.content,
    jdProfile,
    userAnswers,
    positioningBrief
  );

  await prisma.customizedResume.create({
    data: {
      sessionId,
      content: result.content,
      changes: result.changes,
      gapAnalysis: {
        provenSkills: customizedGap.provenSkills,
        possibleSkills: customizedGap.possibleSkills,
        missingSkills: customizedGap.missingSkills,
        positioningBrief: customizedGap.positioningBrief,
      },
    },
  });

  await prisma.customizationSession.update({
    where: { id: sessionId },
    data: { status: "REWRITTEN" },
  });

  revalidatePath(`/customize/${sessionId}/builder`);
  return { success: true };
}

export async function exportResumePdf(
  sessionId: string
): Promise<{ data: string; fileName: string; mimeType: string }> {
  const session = await getSession(sessionId);

  const customized = session.customizedResumes[0];
  if (!customized) {
    throw new Error("No customized resume found. Generate one first.");
  }

  const profile = resumeProfileSchema.parse(customized.content);
  const original = resumeProfileSchema.parse(session.resume.parsedContent);
  const layoutHints = profile.layoutHints ?? original.layoutHints;

  const baseName =
    session.resume.originalFileName.replace(/\.[^.]+$/, "") ?? "resume";

  const buffer = await exportToPdf(profile, layoutHints);
  await prisma.customizationSession.update({
    where: { id: sessionId },
    data: { status: "EXPORTED" },
  });

  return {
    data: buffer.toString("base64"),
    fileName: `${baseName}-customized.pdf`,
    mimeType: "application/pdf",
  };
}

export async function unlockApp(password: string, nextPath: string) {
  const { verifyPassword, setAccessCookie } = await import(
    "@/lib/auth/app-password"
  );

  if (!verifyPassword(password)) {
    throw new Error("Incorrect password");
  }

  await setAccessCookie();
  redirect(nextPath || "/customize/new");
}
