import { Card, CardContent } from "@/components/ui/card";
import type { PositioningBrief } from "@/lib/validators/schemas";

export function PositioningBriefCard({ brief }: { brief: PositioningBrief }) {
  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardContent className="space-y-3 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">
          Authentic positioning
        </p>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-white px-3 py-1 font-medium">
            {brief.backgroundRole}
          </span>
          <span className="text-blue-600">→</span>
          <span className="rounded-full bg-white px-3 py-1 font-medium">
            {brief.targetRole}
          </span>
        </div>
        <p className="text-sm text-blue-900">{brief.authenticAngle}</p>
        <p className="text-xs text-blue-700">{brief.bridgingNarrative}</p>
        <p className="text-xs text-blue-600">
          We reframe your real work — we never invent experience or change your
          job title without evidence.
        </p>
      </CardContent>
    </Card>
  );
}
