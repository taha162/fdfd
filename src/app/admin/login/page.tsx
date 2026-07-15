import { redirect } from "next/navigation";

import { Card } from "@/components/ui/card";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";
import { LoginForm } from "@/features/admin/login-form";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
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
