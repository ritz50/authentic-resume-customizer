import type { ResumeProfile } from "@/lib/validators/schemas";

export function ResumeDisplay({ profile }: { profile: ResumeProfile }) {
  return (
    <div className="space-y-5 text-sm leading-relaxed">
      {profile.contact.name && (
        <div className="text-center border-b border-zinc-200 pb-4">
          <h2 className="text-xl font-bold">{profile.contact.name}</h2>
          <p className="mt-1 text-zinc-500">
            {[
              profile.contact.email,
              profile.contact.phone,
              profile.contact.location,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      )}

      {profile.summary && (
        <section>
          <h3 className="mb-2 border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Summary
          </h3>
          <p>{profile.summary}</p>
        </section>
      )}

      {profile.experience.length > 0 && (
        <section>
          <h3 className="mb-2 border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Experience
          </h3>
          <div className="space-y-4">
            {profile.experience.map((exp, i) => (
              <div key={i}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold">
                    {exp.title} — {exp.company}
                  </p>
                  {(exp.startDate || exp.endDate) && (
                    <p className="text-xs text-zinc-500">
                      {exp.startDate}
                      {exp.endDate ? ` – ${exp.endDate}` : ""}
                    </p>
                  )}
                </div>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {profile.skills.length > 0 && (
        <section>
          <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Skills
          </h3>
          <p>{profile.skills.join(", ")}</p>
        </section>
      )}

      {profile.tools.length > 0 && (
        <section>
          <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Tools
          </h3>
          <p>{profile.tools.join(", ")}</p>
        </section>
      )}

      {profile.languages.length > 0 && (
        <section>
          <h3 className="mb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Languages
          </h3>
          <p>{profile.languages.join(", ")}</p>
        </section>
      )}

      {profile.education.length > 0 && (
        <section>
          <h3 className="mb-2 border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Education
          </h3>
          {profile.education.map((edu, i) => (
            <p key={i}>
              {edu.institution}
              {edu.degree ? ` — ${edu.degree}` : ""}
            </p>
          ))}
        </section>
      )}

      {profile.certifications.length > 0 && (
        <section>
          <h3 className="mb-2 border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Certifications
          </h3>
          {profile.certifications.map((cert, i) => (
            <p key={i}>{cert.name}</p>
          ))}
        </section>
      )}

      {profile.projects.length > 0 && (
        <section>
          <h3 className="mb-2 border-b border-zinc-200 pb-1 text-xs font-bold uppercase tracking-wide text-zinc-700">
            Projects
          </h3>
          {profile.projects.map((project, i) => (
            <div key={i} className="mb-2">
              <p className="font-medium">{project.name}</p>
              {project.description && (
                <p className="text-zinc-600">{project.description}</p>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
