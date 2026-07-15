import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";

import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export type AdminContext = {
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>;
  userEmail: string;
};

/**
 * Gate for every admin page and mutation. Requires an authenticated user
 * that is present in the `admin_users` allow-list — authentication alone is
 * not authorization. RLS enforces the same rule at the database layer;
 * this check exists to fail fast with a redirect instead of a query error.
 *
 * Wrapped in React cache() so the layout and page share one lookup per
 * request.
 */
export const requireAdmin = cache(async (): Promise<AdminContext> => {
  // Demo mode: the login page explains how to connect Supabase.
  if (!isSupabaseConfigured) redirect("/admin/login");

  const supabase = await createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: adminRow } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!adminRow) redirect("/admin/login?error=not-admin");

  return { supabase, userEmail: user.email ?? "" };
});
