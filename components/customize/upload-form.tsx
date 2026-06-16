"use client";

import { useState, useTransition } from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createCustomizationSession } from "@/features/session/actions";

export function UploadForm({
  disabled = false,
  maxJdCharacters = 6000,
}: {
  disabled?: boolean;
  maxJdCharacters?: number;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!file || !jd.trim()) {
      setError("Please upload a resume and paste a job description.");
      return;
    }

    if (jd.length > maxJdCharacters) {
      setError(
        `Job description is too long. Maximum ${maxJdCharacters.toLocaleString()} characters.`
      );
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("jobDescription", jd);

    startTransition(async () => {
      try {
        await createCustomizationSession(formData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Resume</CardTitle>
        </CardHeader>
        <CardContent>
          <label
            htmlFor="resume-upload"
            className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 p-8 transition hover:border-zinc-400"
          >
            <Upload className="mb-2 h-8 w-8 text-zinc-400" />
            <span className="text-sm font-medium">
              {file ? file.name : "Drop PDF or DOCX here (max 5MB)"}
            </span>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Paste the full job description here..."
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            className="min-h-[200px]"
          />
          <p
            className={`mt-2 text-xs ${jd.length > maxJdCharacters ? "text-red-600" : "text-zinc-500"}`}
          >
            {jd.length.toLocaleString()} / {maxJdCharacters.toLocaleString()}{" "}
            characters
          </p>
        </CardContent>
      </Card>

      <p className="text-xs text-zinc-500">
        We process your resume with AI to customize it. Data is stored securely
        and never shared with other users.
      </p>

      {error && (
        <p className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</p>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={disabled || isPending}
      >
        {disabled
          ? "Complete setup above first"
          : isPending
            ? "Parsing resume..."
            : "Upload & Continue"}
      </Button>
    </form>
  );
}
