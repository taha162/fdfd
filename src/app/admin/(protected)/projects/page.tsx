import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import { moveProject } from "@/features/admin/projects/actions";
import { AdminPageHeader, EmptyState } from "@/features/admin/ui";

function MoveButton({
  id,
  direction,
  disabled,
}: {
  id: string;
  direction: "up" | "down";
  disabled: boolean;
}) {
  return (
    <form action={moveProject} className="inline">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="direction" value={direction} />
      <button
        type="submit"
        disabled={disabled}
        aria-label={direction === "up" ? "Move up" : "Move down"}
        className="rounded px-1.5 py-0.5 font-mono text-sm text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
      >
        {direction === "up" ? "↑" : "↓"}
      </button>
    </form>
  );
}

export default async function AdminProjectsPage() {
  const { supabase } = await requireAdmin();

  const { data: projects, error } = await supabase
    .from("projects")
    .select("id, slug, title, status, featured, updated_at")
    .order("sort_order")
    .order("created_at");

  if (error) throw new Error(`Failed to load projects: ${error.message}`);

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description="Order here controls the public listing. Drafts are only visible to you."
        action={
          <Link
            href="/admin/projects/new"
            className={buttonVariants({ size: "sm" })}
          >
            New project
          </Link>
        }
      />

      {projects.length === 0 ? (
        <EmptyState>No projects yet — create the first one.</EmptyState>
      ) : (
        <Card>
          <ul className="divide-y divide-line">
            {projects.map((project, index) => (
              <li
                key={project.id}
                className="flex items-center gap-3 px-4 py-3"
              >
                <span className="flex shrink-0 flex-col">
                  <MoveButton
                    id={project.id}
                    direction="up"
                    disabled={index === 0}
                  />
                  <MoveButton
                    id={project.id}
                    direction="down"
                    disabled={index === projects.length - 1}
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <Link
                    href={`/admin/projects/${project.id}`}
                    className="block truncate text-sm font-medium text-ink hover:text-accent"
                  >
                    {project.title}
                  </Link>
                  <p className="truncate font-mono text-xs text-ink-muted">
                    /{project.slug}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {project.featured ? (
                    <Badge className="text-accent">Featured</Badge>
                  ) : null}
                  <Badge
                    className={
                      project.status === "published"
                        ? "text-success"
                        : "text-warning"
                    }
                  >
                    {project.status}
                  </Badge>
                  <time
                    dateTime={project.updated_at}
                    className="hidden font-mono text-xs text-ink-muted sm:block"
                  >
                    {project.updated_at.slice(0, 10)}
                  </time>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
