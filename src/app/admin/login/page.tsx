import { redirect } from "next/navigation";

import { Card } from "@/components/ui/card";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";
import { LoginForm } from "@/features/admin/login-form";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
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

export default async function LoginPage({ searchParams }: LoginPageProps) {
  if (!isSupabaseConfigured) return <SetupNotice />;

  const { error } = await searchParams;

  // Already signed in → straight to the dashboard (the layout guard will
  // bounce non-admins back here with ?error=not-admin).
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user && error !== "not-admin") redirect("/admin");

  return (
    <main className="flex min-h-dvh items-center justify-center bg-blueprint px-6">
      <div className="w-full max-w-sm">
        <p className="text-center technical-label">Restricted access</p>
        <h1 className="mt-3 text-center text-2xl font-semibold tracking-tight">
          Admin dashboard
        </h1>
        <Card className="mt-8 p-6">
          <LoginForm
            notice={
              error === "not-admin"
                ? "This account is not on the admin allow-list. See docs/SUPABASE-SETUP.md."
                : undefined
            }
          />
        </Card>
      </div>
    </main>
  );
}
