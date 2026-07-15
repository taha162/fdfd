import Link from "next/link";

import { AdminNav } from "@/features/admin/admin-nav";
import { requireAdmin } from "@/features/admin/auth";
import { signOut } from "@/features/admin/session-actions";

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { userEmail } = await requireAdmin();

  return (
    <div className="flex min-h-dvh">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-line lg:flex">
        <div className="border-b border-line px-5 py-5">
          <Link href="/admin" className="technical-label">
            Control panel
          </Link>
        </div>
        <div className="flex-1 overflow-y-auto p-3">
          <AdminNav orientation="vertical" />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b glass">
          <div className="flex h-14 items-center justify-between gap-4 px-4 sm:px-6">
            <div className="min-w-0 lg:hidden">
              <AdminNav orientation="horizontal" />
            </div>
            <div className="ml-auto flex shrink-0 items-center gap-4">
              <span className="hidden font-mono text-xs text-ink-muted sm:inline">
                {userEmail}
              </span>
              <Link
                href="/"
                className="text-sm text-ink-secondary transition-colors hover:text-ink"
              >
                View site
              </Link>
              <form action={signOut}>
                <button
                  type="submit"
                  className="text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
