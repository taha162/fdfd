import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import { ConfirmSubmitButton } from "@/features/admin/confirm-submit-button";
import {
  createExperience,
  deleteExperience,
  moveExperience,
  updateExperience,
} from "@/features/admin/experience/actions";
import { ExperienceForm } from "@/features/admin/experience/experience-form";
import { AdminPageHeader, EmptyState } from "@/features/admin/ui";
import { formatDateRange } from "@/lib/utils";

interface ExperienceRow {
  id: string;
  kind: string;
  role: string;
  organization: string;
  location: string | null;
  start_date: string;
  end_date: string | null;
  summary: string;
  highlights: string[];
  technologies: string[];
  published: boolean;
}

const rowButton =
  "rounded px-1.5 py-0.5 font-mono text-sm text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30";

type AdminExperiencePageProps = {
  searchParams: Promise<{ edit?: string }>;
};

export default async function AdminExperiencePage({
  searchParams,
}: AdminExperiencePageProps) {
  const { edit } = await searchParams;
  const { supabase } = await requireAdmin();

  const { data, error } = await supabase
    .from("experiences")
    .select(
      "id, kind, role, organization, location, start_date, end_date, summary, highlights, technologies, published",
    )
    .order("sort_order")
    .order("start_date", { ascending: false });
  if (error) throw new Error(`Failed to load experiences: ${error.message}`);

  const rows = data as unknown as ExperienceRow[];
  const editing = edit ? rows.find((row) => row.id === edit) : undefined;

  return (
    <>
      <AdminPageHeader
        title="Experience"
        description="Entries appear on the experience timeline in this order."
      />

      {rows.length === 0 ? (
        <EmptyState>
          No experience entries yet — add the first one below.
        </EmptyState>
      ) : (
        <Card className="mb-8">
          <ul className="divide-y divide-line">
            {rows.map((row, index) => (
              <li key={row.id} className="flex items-center gap-3 px-4 py-3">
                <span className="flex shrink-0 flex-col">
                  <form action={moveExperience} className="inline">
                    <input type="hidden" name="id" value={row.id} />
                    <input type="hidden" name="direction" value="up" />
                    <button
                      type="submit"
                      disabled={index === 0}
                      aria-label="Move up"
                      className={rowButton}
                    >
                      ↑
                    </button>
                  </form>
                  <form action={moveExperience} className="inline">
                    <input type="hidden" name="id" value={row.id} />
                    <input type="hidden" name="direction" value="down" />
                    <button
                      type="submit"
                      disabled={index === rows.length - 1}
                      aria-label="Move down"
                      className={rowButton}
                    >
                      ↓
                    </button>
                  </form>
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">
                    {row.role}
                  </p>
                  <p className="truncate text-xs text-ink-muted">
                    {row.organization} ·{" "}
                    <span className="font-mono">
                      {formatDateRange(row.start_date, row.end_date)}
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Badge>{row.kind}</Badge>
                  <Badge
                    className={row.published ? "text-success" : "text-warning"}
                  >
                    {row.published ? "published" : "hidden"}
                  </Badge>
                  <Link href={`?edit=${row.id}`} className={rowButton}>
                    Edit
                  </Link>
                  <form action={deleteExperience}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmitButton
                      confirmMessage={`Delete "${row.role}" permanently?`}
                    >
                      Delete
                    </ConfirmSubmitButton>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <Card className="max-w-2xl p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="technical-label">
            {editing ? "Edit experience" : "Add experience"}
          </h2>
          {editing ? (
            <Link
              href="/admin/experience"
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              Cancel
            </Link>
          ) : null}
        </div>
        <ExperienceForm
          key={editing?.id ?? "new"}
          action={editing ? updateExperience : createExperience}
          submitLabel={editing ? "Save changes" : "Add experience"}
          defaults={
            editing
              ? {
                  id: editing.id,
                  kind: editing.kind,
                  role: editing.role,
                  organization: editing.organization,
                  location: editing.location,
                  startDate: editing.start_date,
                  endDate: editing.end_date,
                  summary: editing.summary,
                  highlights: editing.highlights,
                  technologies: editing.technologies,
                  published: editing.published,
                }
              : undefined
          }
        />
      </Card>
    </>
  );
}
