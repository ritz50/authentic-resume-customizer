import { AppHeader } from "@/components/layout/app-header";
import { WorkflowStepper } from "@/components/customize/workflow-stepper";

export default function CustomizeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <WorkflowStepper />
        {children}
      </main>
    </>
  );
}
