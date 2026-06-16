import { pdf } from "@react-pdf/renderer";
import React from "react";
import type { LayoutHints, ResumeProfile } from "@/lib/validators/schemas";
import { ResumePdfDocument } from "./resume-pdf-document";

export async function exportToPdf(
  profile: ResumeProfile,
  layoutHints?: LayoutHints
): Promise<Buffer> {
  const element = React.createElement(ResumePdfDocument, {
    profile,
    layoutHints,
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const blob = await pdf(element as any).toBlob();
  const arrayBuffer = await blob.arrayBuffer();
  return Buffer.from(arrayBuffer);
}
