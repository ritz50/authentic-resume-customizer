"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  CompareArtifact,
  GapAnalysisArtifact,
  QuestionArtifact,
} from "@/components/landing/value-artifacts";

const FRAMES = [
  { id: "gap", label: "Gap analysis", Component: GapAnalysisArtifact },
  { id: "question", label: "Targeted questions", Component: QuestionArtifact },
  { id: "compare", label: "Side-by-side PDF", Component: CompareArtifact },
] as const;

const INTERVAL_MS = 2800;

export function ArtifactGifShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % FRAMES.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [paused, reduceMotion]);

  return (
    <div
      className="relative mx-auto w-full max-w-[420px] lg:max-w-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-indigo-400/25 via-violet-400/15 to-indigo-300/20 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-2xl shadow-indigo-950/15 ring-1 ring-indigo-100/80">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/90 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            Product preview
          </span>
        </div>

        <div className="relative min-h-[340px] bg-gradient-to-b from-slate-50/50 to-white p-4 sm:min-h-[360px]">
          {FRAMES.map((frame, index) => (
            <div
              key={frame.id}
              className={cn(
                "absolute inset-4 transition-all duration-700 ease-in-out",
                index === active
                  ? "z-10 translate-y-0 scale-100 opacity-100"
                  : "z-0 translate-y-2 scale-[0.97] opacity-0 pointer-events-none"
              )}
              aria-hidden={index !== active}
            >
              <frame.Component />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            {FRAMES.map((frame, index) => (
              <button
                key={frame.id}
                type="button"
                onClick={() => setActive(index)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === active
                    ? "w-6 bg-indigo-600"
                    : "w-2 bg-slate-200 hover:bg-slate-300"
                )}
                aria-label={`Show ${frame.label}`}
              />
            ))}
          </div>
          <p className="text-xs font-medium text-slate-500">
            {FRAMES[active].label}
          </p>
        </div>
      </div>

      <p className="mt-3 text-center text-[11px] text-slate-500">
        {reduceMotion
          ? "Use dots to switch views"
          : "Auto-plays · hover to pause"}
      </p>
    </div>
  );
}
