import { GapItemCard } from "@/components/gap-analysis/gap-item-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResumeDisplay } from "@/components/resume/resume-display";
import type { GapItem, ResumeProfile } from "@/lib/validators/schemas";

export function ResumeWithGapsPanel({
  title,
  profile,
  proven,
  possible,
  missing,
}: {
  title: string;
  profile: ResumeProfile;
  proven: GapItem[];
  possible: GapItem[];
  missing: GapItem[];
}) {
  const expertise = [...proven, ...possible];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <ResumeDisplay profile={profile} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Expertise</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {expertise.length > 0 ? (
            expertise.map((item, i) => <GapItemCard key={i} item={item} />)
          ) : (
            <p className="text-sm text-zinc-500">
              No matching expertise identified for this role.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Gaps</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {missing.length > 0 ? (
            missing.map((item, i) => <GapItemCard key={i} item={item} />)
          ) : (
            <p className="text-sm text-zinc-500">
              No significant gaps — strong alignment with the role.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
