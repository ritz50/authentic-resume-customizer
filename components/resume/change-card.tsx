import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ResumeChange } from "@/lib/validators/schemas";

export function ChangeCard({ change }: { change: ResumeChange }) {
  return (
    <Card className="border-l-4 border-l-blue-500">
      <CardContent className="space-y-3 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase text-zinc-500">
            {change.section}
          </span>
          <Badge variant="outline">{change.evidenceSource}</Badge>
        </div>
        <div>
          <p className="text-xs font-medium text-zinc-500">Original</p>
          <p className="text-sm line-through text-zinc-600">{change.original}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-zinc-500">Updated</p>
          <p className="text-sm font-medium">{change.updated}</p>
        </div>
        <div>
          <p className="text-xs font-medium text-zinc-500">Reason</p>
          <p className="text-sm text-zinc-700">{change.reason}</p>
        </div>
      </CardContent>
    </Card>
  );
}
