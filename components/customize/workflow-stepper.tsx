"use client";

import { usePathname } from "next/navigation";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { id: "upload", label: "Upload" },
  { id: "gap", label: "Gaps" },
  { id: "questions", label: "Questions" },
  { id: "compare", label: "Compare" },
];

function getStepIndex(pathname: string): number {
  if (pathname.endsWith("/gap-analysis")) return 1;
  if (pathname.endsWith("/questions")) return 2;
  if (pathname.endsWith("/builder")) return 3;
  if (pathname.endsWith("/new")) return 0;
  return 0;
}

export function WorkflowStepper() {
  const pathname = usePathname();
  const current = getStepIndex(pathname);

  if (!pathname.startsWith("/customize/")) return null;

  return (
    <nav
      aria-label="Progress"
      className="mb-8 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm"
    >
      <ol className="flex items-center justify-between gap-2">
        {STEPS.map((step, index) => {
          const done = index < current;
          const active = index === current;

          return (
            <li key={step.id} className="flex flex-1 items-center gap-2">
              <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                    done && "bg-emerald-600 text-white",
                    active && !done && "bg-zinc-900 text-white",
                    !done && !active && "bg-zinc-100 text-zinc-400"
                  )}
                >
                  {done ? <Check className="h-4 w-4" /> : index + 1}
                </div>
                <span
                  className={cn(
                    "text-xs text-center truncate w-full",
                    active ? "font-semibold text-zinc-900" : "text-zinc-500"
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={cn(
                    "hidden sm:block h-px flex-1 max-w-8",
                    index < current ? "bg-emerald-400" : "bg-zinc-200"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
