"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { continueFromGapAnalysis } from "@/features/session/actions";

export function GapAnalysisActions({
  sessionId,
  pendingQuestionCount,
}: {
  sessionId: string;
  pendingQuestionCount: number;
}) {
  const [isPending, startTransition] = useTransition();

  function handleContinue() {
    startTransition(async () => {
      await continueFromGapAnalysis(sessionId);
    });
  }

  return (
    <Button onClick={handleContinue} disabled={isPending} size="lg">
      {isPending
        ? "Continuing..."
        : pendingQuestionCount > 0
          ? `Continue to Questions (${pendingQuestionCount})`
          : "Continue to Customize Resume"}
    </Button>
  );
}
