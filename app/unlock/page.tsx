import { redirect } from "next/navigation";
import { Suspense } from "react";
import { isPasswordProtectionEnabled } from "@/lib/auth/app-password";
import { CUSTOMIZE_START_PATH } from "@/lib/auth/entry-path";
import { UnlockForm } from "./unlock-form";

type UnlockPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function UnlockPage({ searchParams }: UnlockPageProps) {
  const { next } = await searchParams;

  if (!isPasswordProtectionEnabled()) {
    redirect(next || CUSTOMIZE_START_PATH);
  }

  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <UnlockForm />
    </Suspense>
  );
}
