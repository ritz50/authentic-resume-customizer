import Link from "next/link";
import { FileText } from "lucide-react";

export function AppHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <FileText className="h-5 w-5" />
          Authentic Resume
        </Link>
        <Link href="/customize/new" className="text-sm text-zinc-600 hover:text-zinc-900">
          New customization
        </Link>
      </div>
    </header>
  );
}
