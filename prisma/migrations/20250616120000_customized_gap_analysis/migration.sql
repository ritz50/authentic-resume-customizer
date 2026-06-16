-- Add gapAnalysis to CustomizedResume
ALTER TABLE "CustomizedResume" ADD COLUMN IF NOT EXISTS "gapAnalysis" JSONB;
