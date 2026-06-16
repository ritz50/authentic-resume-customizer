import { QuestionsClient } from "@/components/customize/questions-client";
import { getSessionData } from "@/features/session/actions";

export default async function QuestionsPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  const session = await getSessionData(sessionId);
  const questions = session.gapAnalysis?.questions ?? [];

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Discovery Questions</h1>
        <p className="text-zinc-600">
          A few questions about transferable experience (up to 5, based on your
          resume and the job). Your answers help us customize accurately.
        </p>
      </div>
      <QuestionsClient sessionId={sessionId} questions={questions} />
    </div>
  );
}
