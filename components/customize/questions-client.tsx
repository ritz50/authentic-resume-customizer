"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { saveAllQuestionAnswers } from "@/features/session/actions";

type Question = {
  id: string;
  skillKey: string;
  question: string;
  status: string;
};

export function QuestionsClient({
  sessionId,
  questions,
}: {
  sessionId: string;
  questions: Question[];
}) {
  const pending = questions.filter((q) => q.status === "PENDING");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [skipped, setSkipped] = useState<Record<string, boolean>>({});
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  if (pending.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="mb-4">All questions answered.</p>
          <Button asChild>
            <a href={`/customize/${sessionId}/builder`}>
              Continue to customize resume
            </a>
          </Button>
        </CardContent>
      </Card>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const payload = pending.map((q) => ({
      questionId: q.id,
      answer: answers[q.id] ?? "",
      skipped: skipped[q.id] ?? false,
    }));

    const unanswered = payload.filter((p) => !p.skipped && !p.answer.trim());
    if (unanswered.length > 0) {
      setError("Answer each question or mark it as not applicable.");
      return;
    }

    startTransition(async () => {
      try {
        await saveAllQuestionAnswers(sessionId, payload);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to save answers");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <p className="text-sm text-zinc-600">
        Up to {pending.length} question{pending.length !== 1 ? "s" : ""} may
        be asked based on your resume and the job description. Answer to help
        us customize your resume accurately.
      </p>

      {pending.map((q, index) => (
        <Card key={q.id}>
          <CardHeader className="pb-2">
            <p className="text-xs font-medium uppercase text-zinc-500">
              {index + 1} of {pending.length} · {q.skillKey}
            </p>
            <CardTitle className="text-base">{q.question}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              placeholder="Brief concrete example from your experience..."
              value={answers[q.id] ?? ""}
              onChange={(e) =>
                setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
              }
              disabled={skipped[q.id]}
              className="min-h-[80px]"
            />
            <label className="flex items-center gap-2 text-sm text-zinc-600">
              <input
                type="checkbox"
                checked={skipped[q.id] ?? false}
                onChange={(e) =>
                  setSkipped((prev) => ({
                    ...prev,
                    [q.id]: e.target.checked,
                  }))
                }
              />
              I haven&apos;t done this
            </label>
          </CardContent>
        </Card>
      ))}

      {error && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={isPending}>
        {isPending ? "Saving..." : "Save & Continue"}
      </Button>
    </form>
  );
}
