import React from "react";
import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { LayoutHints, ResumeProfile } from "@/lib/validators/schemas";
import {
  createPdfStyles,
  DEFAULT_SECTION_ORDER,
  formatDateRange,
} from "./pdf-styles";

function SectionTitle({
  children,
  style,
}: {
  children: string;
  style: ReturnType<typeof createPdfStyles>;
}) {
  return <Text style={style.sectionTitle}>{children}</Text>;
}

function BulletList({
  items,
  style,
}: {
  items: string[];
  style: ReturnType<typeof createPdfStyles>;
}) {
  return (
    <>
      {items.map((bullet) => (
        <View key={bullet} style={style.bulletRow} wrap={false}>
          <Text style={style.bulletDot}>•</Text>
          <Text style={style.bulletText}>{bullet}</Text>
        </View>
      ))}
    </>
  );
}

function InlineOrSection({
  label,
  items,
  format,
  style,
}: {
  label: string;
  items: string[];
  format: "inline" | "section" | "bullets";
  style: ReturnType<typeof createPdfStyles>;
}) {
  if (items.length === 0) return null;

  if (format === "inline") {
    return (
      <View style={style.section}>
        <View style={style.inlineSection}>
          <Text>
            <Text style={style.inlineLabel}>{label}: </Text>
            <Text style={style.inlineValue}>{items.join(", ")}</Text>
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={style.section}>
      <SectionTitle style={style}>{label}</SectionTitle>
      {format === "bullets" ? (
        <BulletList items={items} style={style} />
      ) : (
        items.map((item) => (
          <Text key={item} style={style.listItem}>
            {item}
          </Text>
        ))
      )}
    </View>
  );
}

function renderSection(
  key: string,
  profile: ResumeProfile,
  hints: LayoutHints | undefined,
  style: ReturnType<typeof createPdfStyles>
): React.ReactNode {
  switch (key) {
    case "summary":
      return profile.summary ? (
        <View key="summary" style={style.section}>
          <SectionTitle style={style}>Summary</SectionTitle>
          <Text style={style.summaryText}>{profile.summary}</Text>
        </View>
      ) : null;

    case "experience":
      return profile.experience.length > 0 ? (
        <View key="experience" style={style.section}>
          <SectionTitle style={style}>Experience</SectionTitle>
          {profile.experience.map((exp) => (
            <View
              key={`${exp.company}-${exp.title}-${exp.startDate}`}
              wrap={false}
            >
              <View style={style.jobHeader}>
                <Text style={style.jobTitle}>
                  {exp.title}
                  {exp.location ? ` — ${exp.location}` : ""}
                </Text>
                <Text style={style.jobDates}>
                  {formatDateRange(exp.startDate, exp.endDate)}
                </Text>
              </View>
              <Text style={style.company}>{exp.company}</Text>
              <BulletList items={exp.bullets} style={style} />
            </View>
          ))}
        </View>
      ) : null;

    case "skills":
      return (
        <InlineOrSection
          key="skills"
          label="Skills"
          items={profile.skills}
          format={hints?.skillsFormat ?? "inline"}
          style={style}
        />
      );

    case "tools":
      return (
        <InlineOrSection
          key="tools"
          label="Tools"
          items={profile.tools}
          format={hints?.toolsFormat ?? "inline"}
          style={style}
        />
      );

    case "languages":
      return (
        <InlineOrSection
          key="languages"
          label="Languages"
          items={profile.languages}
          format={hints?.languagesFormat ?? "inline"}
          style={style}
        />
      );

    case "education":
      return profile.education.length > 0 ? (
        <View key="education" style={style.section}>
          <SectionTitle style={style}>Education</SectionTitle>
          {profile.education.map((edu) => (
            <View key={edu.institution} style={style.educationItem}>
              <Text>
                {edu.institution}
                {edu.degree ? ` — ${edu.degree}` : ""}
                {edu.field ? `, ${edu.field}` : ""}
                {edu.graduationDate ? ` (${edu.graduationDate})` : ""}
              </Text>
            </View>
          ))}
        </View>
      ) : null;

    case "certifications":
      return profile.certifications.length > 0 ? (
        <View key="certifications" style={style.section}>
          <SectionTitle style={style}>Certifications</SectionTitle>
          {profile.certifications.map((cert) => (
            <Text key={cert.name} style={{ marginBottom: 3 }}>
              {cert.name}
              {cert.issuer ? ` — ${cert.issuer}` : ""}
              {cert.date ? ` (${cert.date})` : ""}
            </Text>
          ))}
        </View>
      ) : null;

    case "projects":
      return profile.projects.length > 0 ? (
        <View key="projects" style={style.section}>
          <SectionTitle style={style}>Projects</SectionTitle>
          {profile.projects.map((project) => (
            <View key={project.name} style={{ marginBottom: 6 }} wrap={false}>
              <Text style={style.jobTitle}>{project.name}</Text>
              {project.description ? (
                <Text style={{ marginBottom: 3 }}>{project.description}</Text>
              ) : null}
              {project.bullets && project.bullets.length > 0 ? (
                <BulletList items={project.bullets} style={style} />
              ) : null}
            </View>
          ))}
        </View>
      ) : null;

    default:
      return null;
  }
}

export function ResumePdfDocument({
  profile,
  layoutHints,
}: {
  profile: ResumeProfile;
  layoutHints?: LayoutHints;
}) {
  const hints = layoutHints ?? profile.layoutHints;
  const style = createPdfStyles(hints);
  const sectionOrder = hints?.sectionOrder?.length
    ? hints.sectionOrder
    : [...DEFAULT_SECTION_ORDER];

  const contactParts = [
    profile.contact.email,
    profile.contact.phone,
    profile.contact.location,
    profile.contact.linkedin,
  ].filter(Boolean);

  const headerAlign =
    hints?.headerAlignment === "left"
      ? "left"
      : hints?.headerAlignment === "right"
        ? "right"
        : "center";

  return (
    <Document>
      <Page size="LETTER" style={style.page}>
        <View style={style.header}>
          {profile.contact.name ? (
            <Text style={style.name}>{profile.contact.name}</Text>
          ) : null}
          {contactParts.length > 0 ? (
            <Text style={[style.contact, { textAlign: headerAlign }]}>
              {contactParts.join("  |  ")}
            </Text>
          ) : null}
        </View>

        {sectionOrder.map((key) => renderSection(key, profile, hints, style))}
      </Page>
    </Document>
  );
}
