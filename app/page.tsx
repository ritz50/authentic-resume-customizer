import Link from "next/link";
import {
  ArrowRight,
  FileText,
  ShieldCheck,
  Upload,
  GitCompare,
  MessageCircle,
  ScanSearch,
} from "lucide-react";
import {
  RoleTransitionArtifact,
} from "@/components/landing/value-artifacts";
import { ArtifactGifShowcase } from "@/components/landing/artifact-gif-showcase";
import { getCustomizeStartHref } from "@/lib/auth/entry-path";

const STEPS = [
  { icon: Upload, label: "Upload", detail: "Resume + JD" },
  { icon: ScanSearch, label: "Gaps", detail: "Current resume" },
  { icon: MessageCircle, label: "Questions", detail: "Up to 5" },
  { icon: GitCompare, label: "Compare", detail: "Download PDF" },
];

export default function LandingPage() {
  const startHref = getCustomizeStartHref();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f6f4ff] text-slate-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
        <div className="absolute right-0 top-1/4 h-80 w-80 rounded-full bg-violet-300/25 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-amber-200/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgb(99 102 241 / 0.12) 1px, transparent 0)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <header className="relative z-10 border-b border-white/50 bg-white/40 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
              <FileText className="h-4 w-4" />
            </div>
            <span className="font-semibold tracking-tight">Authentic Resume</span>
          </div>
          <Link
            href={startHref}
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm ring-1 ring-indigo-100 transition hover:bg-indigo-50 hover:shadow-md"
          >
            Get started
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pt-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-1 text-xs font-medium text-emerald-800 shadow-sm">
              <ShieldCheck className="h-3.5 w-3.5" />
              Evidence-based · never invented
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
              Your resume,{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                positioned honestly
              </span>{" "}
              for the role
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium text-slate-700 sm:text-lg">
              Reframe real experience for adjacent roles — with proof at every
              step.
            </p>

            <div className="mt-5">
              <RoleTransitionArtifact />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={startHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-7 text-sm font-semibold text-white shadow-xl shadow-indigo-500/30 transition hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/40"
              >
                Customize my resume
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </Link>
              <span className="text-sm text-slate-500">No sign-up · ~2 minutes</span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              {STEPS.map((step, i) => (
                <div
                  key={step.label}
                  className="group rounded-2xl border border-white/70 bg-white/70 p-3 shadow-sm backdrop-blur-sm transition hover:border-indigo-200/80 hover:shadow-md"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-100">
                      <step.icon className="h-4 w-4" />
                    </div>
                    <span className="text-[10px] font-bold text-indigo-300">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    {step.label}
                  </p>
                  <p className="text-xs text-slate-500">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end lg:pt-4">
            <ArtifactGifShowcase />
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/50 bg-white/30 py-4 text-center text-xs text-slate-500 backdrop-blur-sm">
        Authentic Resume Customizer
      </footer>
    </div>
  );
}
