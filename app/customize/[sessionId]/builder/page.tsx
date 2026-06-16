import { BuilderClient } from "@/components/customize/builder-client";
import { getSessionData } from "@/features/session/actions";
import {
  gapItemSchema,
  resumeProfileSchema,
} from "@/lib/validators/schemas";

function parseGaps(data: unknown) {
  if (!data || typeof data !== "object") {
    return { proven: [], possible: [], missing: [] };
  }
  const record = data as Record<string, unknown>;
  return {
    proven: Array.isArray(record.provenSkills)
      ? record.provenSkills.map((i) => gapItemSchema.parse(i))
      : [],
    possible: Array.isArray(record.possibleSkills)
      ? record.possibleSkills.map((i) => gapItemSchema.parse(i))
      : [],
    missing: Array.isArray(record.missingSkills)
      ? record.missingSkills.map((i) => gapItemSchema.parse(i))
      : [],
  };
}

export default async function BuilderPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  const session = await getSessionData(sessionId);

  const original = resumeProfileSchema.parse(session.resume.parsedContent);
  const customizedRecord = session.customizedResumes[0];
  const customized = customizedRecord
    ? resumeProfileSchema.parse(customizedRecord.content)
    : null;

  const originalGaps = parseGaps(session.gapAnalysis);
  const customizedGaps = customizedRecord?.gapAnalysis
    ? parseGaps(customizedRecord.gapAnalysis)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Compare Resumes</h1>
        <p className="text-zinc-600">
          Your original and customized resumes, with expertise and gaps for
          this role shown below each.
        </p>
      </div>
      <BuilderClient
        sessionId={sessionId}
        original={original}
        customized={customized}
        originalGaps={originalGaps}
        customizedGaps={customizedGaps}
      />
    </div>
  );
}
