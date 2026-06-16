import type { LucideIcon } from "lucide-react";
import { ArrowRight, Download, MessageSquare, ScanSearch } from "lucide-react";

function ArtifactShell({
  label,
  icon: Icon,
  children,
  className = "",
}: {
  label: string;
  icon: LucideIcon;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/80 bg-white/90 shadow-lg shadow-indigo-950/5 backdrop-blur-sm ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-3 py-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-100 text-indigo-600">
          <Icon className="h-3.5 w-3.5" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          {label}
        </span>
      </div>
      <div className="p-3">{children}</div>
    </div>
  );
}

export function RoleTransitionArtifact() {
  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50/90 to-violet-50/90 px-4 py-3 shadow-sm">
      <span className="text-xs font-medium text-slate-600">Adjacent role</span>
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
        <span className="rounded-lg bg-white px-2.5 py-1 shadow-sm ring-1 ring-slate-200/80">
          Product Manager
        </span>
        <ArrowRight className="h-4 w-4 text-indigo-500" />
        <span className="rounded-lg bg-indigo-600 px-2.5 py-1 text-white shadow-md shadow-indigo-500/25">
          Product Operations Manager
        </span>
      </div>
    </div>
  );
}

export function GapAnalysisArtifact() {
  return (
    <ArtifactShell label="Gap analysis" icon={ScanSearch}>
      <div className="mb-2 flex gap-1">
        {[
          { name: "Proven", count: 4, active: true },
          { name: "Possible", count: 2, active: false },
          { name: "Missing", count: 1, active: false },
        ].map((tab) => (
          <span
            key={tab.name}
            className={`rounded-md px-2 py-0.5 text-[10px] font-medium ${
              tab.active
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {tab.name} ({tab.count})
          </span>
        ))}
      </div>
      <div className="space-y-2">
        <div className="rounded-lg border border-emerald-100 bg-emerald-50/50 p-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-slate-800">
              Cross-functional delivery
            </span>
            <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700">
              high
            </span>
          </div>
          <p className="mt-1 text-[10px] italic text-slate-600">
            &ldquo;Led roadmap execution across eng & design…&rdquo;
          </p>
        </div>
        <div className="rounded-lg border border-amber-100 bg-amber-50/40 p-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-slate-800">
              Process optimization
            </span>
            <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-medium text-amber-700">
              medium
            </span>
          </div>
        </div>
      </div>
    </ArtifactShell>
  );
}

export function QuestionArtifact() {
  return (
    <ArtifactShell label="Targeted question" icon={MessageSquare}>
      <p className="mb-1 text-[10px] font-medium text-indigo-600">
        1 of 3 · process optimization
      </p>
      <p className="text-[11px] font-medium leading-snug text-slate-800">
        Describe when you improved a team workflow or operational process.
      </p>
      <div className="mt-2 rounded-lg border border-dashed border-slate-200 bg-slate-50/80 px-2 py-2 text-[10px] text-slate-400">
        Brief concrete example from your experience…
      </div>
    </ArtifactShell>
  );
}

export function CompareArtifact() {
  return (
    <ArtifactShell label="Side-by-side PDF" icon={Download}>
      <div className="grid grid-cols-2 gap-2">
        <CompareColumn title="Original" muted />
        <CompareColumn title="Customized" highlighted />
      </div>
      <div className="mt-2 flex items-center justify-between rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-2 text-[10px] font-semibold text-white shadow-md">
        <span>Expertise & gaps below each</span>
        <Download className="h-3.5 w-3.5" />
      </div>
    </ArtifactShell>
  );
}

function CompareColumn({
  title,
  muted = false,
  highlighted = false,
}: {
  title: string;
  muted?: boolean;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-lg p-2 ${
        highlighted
          ? "bg-indigo-50 ring-1 ring-indigo-200/60"
          : "bg-slate-50 ring-1 ring-slate-200/60"
      }`}
    >
      <p
        className={`mb-1.5 text-[9px] font-bold uppercase tracking-wide ${
          highlighted ? "text-indigo-600" : "text-slate-500"
        }`}
      >
        {title}
      </p>
      <div className="space-y-1">
        <div
          className={`h-1 rounded-full ${muted ? "w-4/5 bg-slate-200" : "w-full bg-indigo-200"}`}
        />
        <div
          className={`h-1 rounded-full ${muted ? "w-3/5 bg-slate-200" : "w-5/6 bg-indigo-200"}`}
        />
        <div
          className={`h-1 rounded-full ${muted ? "w-2/3 bg-slate-200" : "w-full bg-indigo-200"}`}
        />
      </div>
      <div className="mt-2 space-y-0.5">
        <p className="text-[8px] font-semibold text-emerald-600">Expertise</p>
        <p className="text-[8px] font-semibold text-amber-600">Gaps</p>
      </div>
    </div>
  );
}
