import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GapAnalysisActions } from "@/components/customize/gap-analysis-actions";
import { GapItemCard } from "@/components/gap-analysis/gap-item-card";
import { PositioningBriefCard } from "@/components/gap-analysis/positioning-brief-card";
import { getSessionData } from "@/features/session/actions";
import {
  gapItemSchema,
  positioningBriefSchema,
} from "@/lib/validators/schemas";

export default async function GapAnalysisPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  const session = await getSessionData(sessionId);
  const gap = session.gapAnalysis;

  const proven = gap
    ? (gap.provenSkills as unknown[]).map((i) => gapItemSchema.parse(i))
    : [];
  const possible = gap
    ? (gap.possibleSkills as unknown[]).map((i) => gapItemSchema.parse(i))
    : [];
  const missing = gap
    ? (gap.missingSkills as unknown[]).map((i) => gapItemSchema.parse(i))
    : [];

  const positioning = gap?.positioningBrief
    ? positioningBriefSchema.parse(gap.positioningBrief)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Gap Analysis</h1>
        <p className="text-zinc-600">
          How your current resume maps to this role — before customization.
        </p>
      </div>

      {positioning && <PositioningBriefCard brief={positioning} />}

      <Tabs defaultValue="proven">
        <TabsList>
          <TabsTrigger value="proven">Proven ({proven.length})</TabsTrigger>
          <TabsTrigger value="possible">
            Possible ({possible.length})
          </TabsTrigger>
          <TabsTrigger value="missing">Missing ({missing.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="proven" className="grid gap-3 md:grid-cols-2">
          {proven.map((item, i) => (
            <GapItemCard key={i} item={item} />
          ))}
          {proven.length === 0 && (
            <p className="text-sm text-zinc-500">No proven matches yet.</p>
          )}
        </TabsContent>

        <TabsContent value="possible" className="grid gap-3 md:grid-cols-2">
          {possible.map((item, i) => (
            <GapItemCard key={i} item={item} />
          ))}
          {possible.length === 0 && (
            <p className="text-sm text-zinc-500">No partial matches found.</p>
          )}
        </TabsContent>

        <TabsContent value="missing" className="grid gap-3 md:grid-cols-2">
          {missing.map((item, i) => (
            <GapItemCard key={i} item={item} />
          ))}
          {missing.length === 0 && (
            <p className="text-sm text-zinc-500">No missing requirements.</p>
          )}
        </TabsContent>
      </Tabs>

      <GapAnalysisActions
        sessionId={sessionId}
        pendingQuestionCount={
          session.gapAnalysis?.questions.filter((q) => q.status === "PENDING")
            .length ?? 0
        }
      />
    </div>
  );
}
