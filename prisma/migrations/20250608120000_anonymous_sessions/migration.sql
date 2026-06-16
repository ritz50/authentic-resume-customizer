-- DropForeignKey
ALTER TABLE "Resume" DROP CONSTRAINT IF EXISTS "Resume_userId_fkey";
ALTER TABLE "JobDescription" DROP CONSTRAINT IF EXISTS "JobDescription_userId_fkey";
ALTER TABLE "CustomizationSession" DROP CONSTRAINT IF EXISTS "CustomizationSession_userId_fkey";

-- DropColumn
ALTER TABLE "Resume" DROP COLUMN IF EXISTS "userId";
ALTER TABLE "JobDescription" DROP COLUMN IF EXISTS "userId";
ALTER TABLE "CustomizationSession" DROP COLUMN IF EXISTS "userId";

-- AlterTable
ALTER TABLE "GapAnalysis" ADD COLUMN IF NOT EXISTS "positioningBrief" JSONB;

-- DropTable
DROP TABLE IF EXISTS "User";
