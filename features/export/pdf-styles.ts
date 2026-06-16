import { StyleSheet } from "@react-pdf/renderer";
import type { LayoutHints } from "@/lib/validators/schemas";

export function createPdfStyles(hints?: LayoutHints) {
  const align =
    hints?.headerAlignment === "left"
      ? "left"
      : hints?.headerAlignment === "right"
        ? "right"
        : "center";

  return StyleSheet.create({
    page: {
      paddingTop: 48,
      paddingBottom: 48,
      paddingHorizontal: 54,
      fontSize: 10.5,
      fontFamily: "Helvetica",
      lineHeight: 1.45,
      color: "#1a1a1a",
    },
    header: {
      marginBottom: 16,
      textAlign: align,
    },
    name: {
      fontSize: 20,
      fontFamily: "Helvetica-Bold",
      marginBottom: 4,
    },
    contact: {
      fontSize: 9.5,
      color: "#444444",
      marginBottom: 4,
    },
    section: {
      marginTop: 14,
    },
    sectionTitle: {
      fontSize: 11,
      fontFamily: "Helvetica-Bold",
      textTransform:
        hints?.sectionTitleStyle === "bold" ? "none" : "uppercase",
      letterSpacing: hints?.sectionTitleStyle === "bold" ? 0 : 0.8,
      marginBottom: 6,
      paddingBottom: 3,
      borderBottomWidth: hints?.sectionTitleStyle === "bold" ? 0 : 1,
      borderBottomColor: "#cccccc",
    },
    summaryText: {
      fontSize: 10.5,
      lineHeight: 1.5,
    },
    jobHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      marginBottom: 2,
      marginTop: 6,
    },
    jobTitle: {
      fontSize: 10.5,
      fontFamily: "Helvetica-Bold",
      flex: 1,
      paddingRight: 8,
    },
    jobDates: {
      fontSize: 9.5,
      color: "#555555",
      textAlign: "right",
      minWidth: 90,
    },
    company: {
      fontSize: 10,
      color: "#333333",
      marginBottom: 3,
    },
    bulletRow: {
      flexDirection: "row",
      marginBottom: 3,
      paddingLeft: 2,
    },
    bulletDot: {
      width: 10,
      fontSize: 10.5,
    },
    bulletText: {
      flex: 1,
      fontSize: 10.5,
      lineHeight: 1.45,
    },
    inlineSection: {
      marginBottom: 4,
    },
    inlineLabel: {
      fontFamily: "Helvetica-Bold",
      fontSize: 10.5,
    },
    inlineValue: {
      fontSize: 10.5,
    },
    listItem: {
      marginBottom: 2,
      fontSize: 10.5,
    },
    educationItem: {
      marginBottom: 4,
    },
  });
}

export const pdfStyles = createPdfStyles();

export function formatDateRange(start?: string, end?: string): string {
  if (start && end) return `${start} – ${end}`;
  return start ?? end ?? "";
}

export const DEFAULT_SECTION_ORDER = [
  "summary",
  "experience",
  "skills",
  "tools",
  "languages",
  "education",
  "certifications",
  "projects",
] as const;
