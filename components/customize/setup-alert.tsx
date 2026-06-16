import { Card, CardContent } from "@/components/ui/card";

export function SetupAlert({
  missing,
}: {
  missing: Array<{ name: string; hint: string }>;
}) {
  if (missing.length === 0) return null;

  return (
    <Card className="border-amber-200 bg-amber-50">
      <CardContent className="space-y-3 p-4">
        <p className="font-medium text-amber-900">Setup required before analyzing</p>
        <ul className="list-inside list-disc space-y-2 text-sm text-amber-800">
          {missing.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong> — {item.hint}
            </li>
          ))}
        </ul>
        <p className="text-sm text-amber-800">
          Edit <code className="rounded bg-amber-100 px-1">.env.local</code> in
          the project root, then restart:{" "}
          <code className="rounded bg-amber-100 px-1">npm run dev</code>
        </p>
      </CardContent>
    </Card>
  );
}
