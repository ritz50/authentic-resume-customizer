import type { EvidenceCorpus, ResumeProfile } from "./schemas";

export type ValidationResult = {
  valid: boolean;
  warnings: string[];
};

function collectText(profile: ResumeProfile): string {
  const parts: string[] = [
    profile.summary ?? "",
    ...profile.skills,
    ...profile.tools,
    ...profile.experience.flatMap((e) => [e.title, e.company, ...e.bullets]),
    ...profile.projects.flatMap((p) => [
      p.name,
      p.description ?? "",
      ...(p.bullets ?? []),
    ]),
    ...profile.certifications.map((c) => c.name),
  ];
  return parts.join(" ").toLowerCase();
}

export function validateRewrite(
  rewritten: ResumeProfile,
  evidence: EvidenceCorpus
): ValidationResult {
  const warnings: string[] = [];
  const evidenceText = [
    evidence.resumeText,
    ...evidence.userAnswers.map((a) => a.answer),
  ]
    .join(" ")
    .toLowerCase();

  const originalText = collectText(evidence.resumeProfile);
  const rewrittenText = collectText(rewritten);

  const numberMatches = rewrittenText.match(/\b\d[\d,]*%?\b/g) ?? [];
  for (const num of numberMatches) {
    const normalized = num.replace(/,/g, "");
    if (
      !evidenceText.includes(normalized) &&
      !originalText.includes(normalized)
    ) {
      warnings.push(`Metric "${num}" may not be supported by evidence.`);
    }
  }

  const rewrittenBullets = rewritten.experience.flatMap((e) => e.bullets);
  for (const bullet of rewrittenBullets) {
    const words = bullet
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length > 6);
    const unsupported = words.filter(
      (w) => !evidenceText.includes(w) && !originalText.includes(w)
    );
    if (unsupported.length > words.length * 0.5 && words.length > 3) {
      warnings.push(
        `Bullet may contain unsupported claims: "${bullet.slice(0, 80)}..."`
      );
    }
  }

  return {
    valid: warnings.length === 0,
    warnings,
  };
}
