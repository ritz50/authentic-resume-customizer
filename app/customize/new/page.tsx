import { SetupAlert } from "@/components/customize/setup-alert";
import { UploadForm } from "@/components/customize/upload-form";
import {
  isDatabaseConfigured,
  isOpenAIConfigured,
} from "@/lib/config/env";
import { inputLimits } from "@/lib/input-limits";

export default function NewCustomizationPage() {
  const missing: Array<{ name: string; hint: string }> = [];

  if (!isOpenAIConfigured()) {
    missing.push({
      name: "OPENAI_API_KEY",
      hint: "Get a key at platform.openai.com/api-keys",
    });
  }
  if (!isDatabaseConfigured()) {
    missing.push({
      name: "DATABASE_URL",
      hint: "Run docker compose up -d and set Postgres URL in .env.local",
    });
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">New Customization</h1>
        <p className="text-zinc-600">
          Upload your resume (PDF or DOCX) and paste the job description. We
          analyze gaps in your current resume, ask targeted questions, then
          show a customized version to compare.
        </p>
      </div>
      <SetupAlert missing={missing} />
      <UploadForm
        disabled={missing.length > 0}
        maxJdCharacters={inputLimits.maxJdCharacters}
      />
    </div>
  );
}
