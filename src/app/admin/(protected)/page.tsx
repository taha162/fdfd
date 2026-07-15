import Link from "next/link";

import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import { AdminPageHeader } from "@/features/admin/ui";

function StatCard({
  label,
  value,
  href,
}: {
  label: string;
  value: number;
  href: string;
}) {
  return (
    <Link href={href} className="block">
      <Card className="p-5 transition-colors hover:border-line-strong">
        <p className="font-mono text-3xl font-medium">{value}</p>
        <p className="mt-1 text-sm text-ink-secondary">{label}</p>
      </Card>
    </Link>
  );
}

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();

  const [projects, published, unread, gallery, recent] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase
      .from("projects")
      .select("*", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("contact_messages")
      .select("*", { count: "exact", head: true })
      .is("read_at", null),
    supabase.from("gallery_images").select("*", { count: "exact", head: true }),
    supabase
      .from("contact_messages")
      .select("id, name, email, subject, created_at, read_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Dashboard"
        description="Content and inbox at a glance."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Projects"
          value={projects.count ?? 0}
          href="/admin/projects"
        />
        <StatCard
          label="Published projects"
          value={published.count ?? 0}
          href="/admin/projects"
        />
        <StatCard
          label="Unread messages"
          value={unread.count ?? 0}
          href="/admin/messages"
        />
        <StatCard
          label="Gallery images"
          value={gallery.count ?? 0}
          href="/admin/gallery"
        />
      </div>

      <section className="mt-10" aria-label="Recent messages">
        <h2 className="mb-4 technical-label">Recent messages</h2>
        {recent.data && recent.data.length > 0 ? (
          <Card>
            <ul className="divide-y divide-line">
              {recent.data.map((message) => (
                <li key={message.id}>
                  <Link
                    href="/admin/messages"
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-2"
                  >
                    <span
                      aria-label={message.read_at ? "Read" : "Unread"}
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        message.read_at ? "bg-line-strong" : "bg-accent"
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-ink">
                        {message.subject}
                      </span>
                      <span className="block truncate text-xs text-ink-muted">
                        {message.name} · {message.email}
                      </span>
                    </span>
                    <time
                      dateTime={message.created_at}
                      className="shrink-0 font-mono text-xs text-ink-muted"
                    >
                      {message.created_at.slice(0, 10)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <p className="text-sm text-ink-muted">No messages yet.</p>
        )}
      </section>
    </>
  );
}
