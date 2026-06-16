import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().optional(),
  email: z.string().optional(),
  phone: z.string().optional(),
  location: z.string().optional(),
  linkedin: z.string().optional(),
});

export const experienceItemSchema = z.object({
  company: z.string(),
  title: z.string(),
  location: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  bullets: z.array(z.string()),
});

export const educationItemSchema = z.object({
  institution: z.string(),
  degree: z.string().optional(),
  field: z.string().optional(),
  graduationDate: z.string().optional(),
});

export const certificationItemSchema = z.object({
  name: z.string(),
  issuer: z.string().optional(),
  date: z.string().optional(),
});

export const projectItemSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  bullets: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
});

export const layoutHintsSchema = z.object({
  headerAlignment: z.enum(["left", "center", "right"]).default("center"),
  sectionOrder: z
    .array(z.string())
    .default([
      "summary",
      "experience",
      "skills",
      "tools",
      "languages",
      "education",
      "certifications",
      "projects",
    ]),
  skillsFormat: z.enum(["inline", "section", "bullets"]).default("inline"),
  toolsFormat: z.enum(["inline", "section"]).default("inline"),
  languagesFormat: z.enum(["inline", "section"]).default("inline"),
  sectionTitleStyle: z.enum(["uppercase", "bold"]).default("uppercase"),
});

export const resumeProfileSchema = z.object({
  contact: contactSchema,
  summary: z.string().optional(),
  experience: z.array(experienceItemSchema),
  skills: z.array(z.string()),
  tools: z.array(z.string()),
  languages: z.array(z.string()).default([]),
  education: z.array(educationItemSchema),
  certifications: z.array(certificationItemSchema),
  projects: z.array(projectItemSchema),
  layoutHints: layoutHintsSchema.optional(),
});

export const jdProfileSchema = z.object({
  title: z.string().optional(),
  requiredSkills: z.array(z.string()),
  preferredSkills: z.array(z.string()),
  responsibilities: z.array(z.string()),
  keywords: z.array(z.string()),
  seniorityLevel: z.string().optional(),
  industry: z.string().optional(),
});

export const gapItemSchema = z.object({
  skill: z.string(),
  category: z.enum(["proven", "possible", "missing"]),
  confidence: z.enum(["high", "medium", "low"]),
  resumeEvidence: z.string().optional(),
  jdRequirement: z.string(),
  reasoning: z.string(),
});

export const questionItemSchema = z.object({
  skillKey: z.string(),
  question: z.string(),
});

export const positioningBriefSchema = z.object({
  backgroundRole: z.string(),
  targetRole: z.string(),
  authenticAngle: z.string(),
  bridgingNarrative: z.string(),
});

export const gapAnalysisResultSchema = z.object({
  provenSkills: z.array(gapItemSchema),
  possibleSkills: z.array(gapItemSchema),
  missingSkills: z.array(gapItemSchema),
});

export const gapAnalysisFullSchema = gapAnalysisResultSchema.extend({
  positioningBrief: positioningBriefSchema,
});

export const discoveryResultSchema = z.object({
  clarificationQuestions: z.array(questionItemSchema).max(5),
});

/** @deprecated Use discoveryResultSchema + gapAnalysisFullSchema */
export const gapAnalysisWithQuestionsSchema = gapAnalysisResultSchema.extend({
  positioningBrief: positioningBriefSchema,
  clarificationQuestions: z.array(questionItemSchema).max(5),
});

export const resumeChangeSchema = z.object({
  section: z.string(),
  path: z.string(),
  original: z.string(),
  updated: z.string(),
  reason: z.string(),
  evidenceSource: z.enum(["resume", "user_response"]),
});

export const rewriteResultSchema = z.object({
  content: resumeProfileSchema,
  changes: z.array(resumeChangeSchema),
});

export type ResumeProfile = z.infer<typeof resumeProfileSchema>;
export type JDProfile = z.infer<typeof jdProfileSchema>;
export type GapItem = z.infer<typeof gapItemSchema>;
export type GapAnalysisResult = z.infer<typeof gapAnalysisResultSchema>;
export type GapAnalysisWithQuestions = z.infer<
  typeof gapAnalysisWithQuestionsSchema
>;
export type GapAnalysisFull = z.infer<typeof gapAnalysisFullSchema>;
export type DiscoveryResult = z.infer<typeof discoveryResultSchema>;
export type LayoutHints = z.infer<typeof layoutHintsSchema>;
export type PositioningBrief = z.infer<typeof positioningBriefSchema>;
export type ResumeChange = z.infer<typeof resumeChangeSchema>;
export type RewriteResult = z.infer<typeof rewriteResultSchema>;
export type QuestionItem = z.infer<typeof questionItemSchema>;

export type EvidenceCorpus = {
  resumeText: string;
  resumeProfile: ResumeProfile;
  positioningBrief?: PositioningBrief;
  jdProfile?: JDProfile;
  userAnswers: Array<{ skillKey: string; question: string; answer: string }>;
};
