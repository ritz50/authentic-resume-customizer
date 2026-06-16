import { Suspense } from "react";
import { UnlockForm } from "./unlock-form";

export default function UnlockPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <UnlockForm />
    </Suspense>
  );
}
