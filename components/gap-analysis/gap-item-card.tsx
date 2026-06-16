import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { GapItem } from "@/lib/validators/schemas";

export function GapItemCard({ item }: { item: GapItem }) {
  const variant =
    item.category === "proven"
      ? "proven"
      : item.category === "possible"
        ? "possible"
        : "missing";

  return (
    <Card>
      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h4 className="font-medium">{item.skill}</h4>
          <Badge variant={variant}>{item.confidence}</Badge>
        </div>
        <p className="mb-2 text-sm text-zinc-600">{item.jdRequirement}</p>
        {item.resumeEvidence && (
          <p className="rounded-md bg-zinc-50 p-2 text-sm italic text-zinc-700">
            &ldquo;{item.resumeEvidence}&rdquo;
          </p>
        )}
        <p className="mt-2 text-xs text-zinc-500">{item.reasoning}</p>
      </CardContent>
    </Card>
  );
}
