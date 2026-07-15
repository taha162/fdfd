import type { Metadata } from "next";

import { Card } from "@/components/ui/card";
import { isSupabaseConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

function SetupNotice() {
  return (
    <main className="flex min-h-dvh items-center justify-center px-6">
      <Card className="max-w-lg p-8">
        <p className="technical-label">Admin unavailable</p>
        <h1 className="mt-3 text-xl font-semibold">
          Supabase is not configured
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          The admin dashboard needs a Supabase project. Copy{" "}
          <code>.env.example</code> to <code>.env.local</code>, fill in{" "}
          <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, apply the migrations, and
          restart the server. Full instructions live in{" "}
          <code>docs/SUPABASE-SETUP.md</code>.
        </p>
      </Card>
    </main>
  );
}

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  return children;
}
