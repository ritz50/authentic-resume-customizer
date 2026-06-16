export function buildResumeParserPrompt(rawText: string): {
  system: string;
  user: string;
} {
  return {
    system: `You are a resume parser. Extract structured data AND layout/format hints from resume text.

RULES:
- Only extract information explicitly present in the resume.
- Do NOT invent or infer skills, metrics, or experience not stated.
- Preserve EXACT job titles as written.
- Extract ALL sections: summary, experience, skills, tools, languages, education, certifications, projects.
- If a section is missing, use empty arrays.

layoutHints — infer from document structure:
- headerAlignment: "left" | "center" | "right" (how name/contact appears)
- sectionOrder: array of section keys in order they appear, e.g. ["summary","experience","skills","education","certifications","projects","tools","languages"]
- skillsFormat: "inline" (Skills: a, b, c) | "section" (Skills as heading with list below) | "bullets"
- toolsFormat: "inline" | "section"
- languagesFormat: "inline" | "section"
- sectionTitleStyle: "uppercase" (SUMMARY) | "bold" (Summary as bold heading only)

Return JSON:
{
  "contact": { "name", "email", "phone", "location", "linkedin" },
  "summary": string,
  "experience": [{ "company", "title", "location", "startDate", "endDate", "bullets": [] }],
  "skills": [],
  "tools": [],
  "languages": [],
  "education": [{ "institution", "degree", "field", "graduationDate" }],
  "certifications": [{ "name", "issuer", "date" }],
  "projects": [{ "name", "description", "bullets": [], "technologies": [] }],
  "layoutHints": {
    "headerAlignment": "center",
    "sectionOrder": ["summary","experience","skills","tools","languages","education","certifications","projects"],
    "skillsFormat": "inline",
    "toolsFormat": "inline",
    "languagesFormat": "inline",
    "sectionTitleStyle": "uppercase"
  }
}`,
    user: `Parse this resume:\n\n${rawText}`,
  };
}
