"use client";

import { useState, useTransition } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ResumeWithGapsPanel } from "@/components/resume/resume-with-gaps-panel";
import { exportResumePdf, generateCustomizedResume } from "@/features/session/actions";
import type { GapItem, ResumeProfile } from "@/lib/validators/schemas";

export function BuilderClient({
  sessionId,
  original,
  customized,
  originalGaps,
  customizedGaps,
}: {
  sessionId: string;
  original: ResumeProfile;
  customized: ResumeProfile | null;
  originalGaps: {
    proven: GapItem[];
    possible: GapItem[];
    missing: GapItem[];
  };
  customizedGaps: {
    proven: GapItem[];
    possible: GapItem[];
    missing: GapItem[];
  } | null;
}) {
  const [isGenerating, startGenerate] = useTransition();
  const [isExporting, startExport] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleGenerate() {
    setError(null);
    startGenerate(async () => {
      try {
        await generateCustomizedResume(sessionId);
        window.location.reload();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Generation failed");
      }
    });
  }

  function handleExportPdf() {
    setError(null);
    startExport(async () => {
      try {
        const result = await exportResumePdf(sessionId);
        const bytes = Uint8Array.from(atob(result.data), (c) => c.charCodeAt(0));
        const blob = new Blob([bytes], { type: result.mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = result.fileName;
        a.click();
        URL.revokeObjectURL(url);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Export failed");
      }
    });
  }

  if (!customized || !customizedGaps) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <p className="mb-4 text-zinc-600">
            Generate your authentically positioned resume. You&apos;ll see your
            original and customized versions side by side, each with expertise
            and gaps for this role.
          </p>
          <Button onClick={handleGenerate} disabled={isGenerating} size="lg">
            {isGenerating ? "Generating..." : "Generate Customized Resume"}
          </Button>
          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={handleExportPdf} disabled={isExporting} size="lg">
          <Download className="mr-2 h-4 w-4" />
          {isExporting ? "Preparing PDF..." : "Download PDF"}
        </Button>
        <Button
          variant="outline"
          onClick={handleGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? "Regenerating..." : "Regenerate"}
        </Button>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="grid gap-8 lg:grid-cols-2">
        <ResumeWithGapsPanel
          title="Original Resume"
          profile={original}
          proven={originalGaps.proven}
          possible={originalGaps.possible}
          missing={originalGaps.missing}
        />
        <ResumeWithGapsPanel
          title="Customized Resume"
          profile={customized}
          proven={customizedGaps.proven}
          possible={customizedGaps.possible}
          missing={customizedGaps.missing}
        />
      </div>
    </div>
  );
}
