import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import { ConfirmSubmitButton } from "@/features/admin/confirm-submit-button";
import {
  createSkill,
  deleteSkill,
  moveSkill,
  updateSkill,
} from "@/features/admin/skills/actions";
import { SkillForm } from "@/features/admin/skills/skill-form";
import { AdminPageHeader, EmptyState } from "@/features/admin/ui";

interface SkillRow {
  id: string;
  category: string;
  name: string;
  level: number | null;
  published: boolean;
}

const rowButton =
  "rounded px-1.5 py-0.5 font-mono text-sm text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30";

function groupByCategory(rows: SkillRow[]): Map<string, SkillRow[]> {
  const groups = new Map<string, SkillRow[]>();
  for (const row of rows) {
    const group = groups.get(row.category) ?? [];
    group.push(row);
    groups.set(row.category, group);
  }
  return groups;
}

type AdminSkillsPageProps = {
  searchParams: Promise<{ edit?: string }>;
};

export default async function AdminSkillsPage({
  searchParams,
}: AdminSkillsPageProps) {
  const { edit } = await searchParams;
  const { supabase } = await requireAdmin();

  const { data, error } = await supabase
    .from("skills")
    .select("id, category, name, level, published")
    .order("category")
    .order("sort_order");
  if (error) throw new Error(`Failed to load skills: ${error.message}`);

  const rows = data as unknown as SkillRow[];
  const groups = groupByCategory(rows);
  const editing = edit ? rows.find((row) => row.id === edit) : undefined;

  return (
    <>
      <AdminPageHeader
        title="Skills"
        description="Grouped by category on the About page; ordering applies within each category."
      />

      {rows.length === 0 ? (
        <EmptyState>No skills yet — add the first one below.</EmptyState>
      ) : (
        <div className="mb-8 space-y-6">
          {[...groups.entries()].map(([category, skills]) => (
            <section key={category} aria-label={category}>
              <h2 className="mb-3 technical-label">{category}</h2>
              <Card>
                <ul className="divide-y divide-line">
                  {skills.map((skill, index) => (
                    <li
                      key={skill.id}
                      className="flex items-center gap-3 px-4 py-2.5"
                    >
                      <span className="flex shrink-0 flex-col">
                        <form action={moveSkill} className="inline">
                          <input type="hidden" name="id" value={skill.id} />
                          <input
                            type="hidden"
                            name="category"
                            value={skill.category}
                          />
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
                        <form action={moveSkill} className="inline">
                          <input type="hidden" name="id" value={skill.id} />
                          <input
                            type="hidden"
                            name="category"
                            value={skill.category}
                          />
                          <input type="hidden" name="direction" value="down" />
                          <button
                            type="submit"
                            disabled={index === skills.length - 1}
                            aria-label="Move down"
                            className={rowButton}
                          >
                            ↓
                          </button>
                        </form>
                      </span>

                      <p className="min-w-0 flex-1 truncate text-sm text-ink">
                        {skill.name}
                      </p>

                      <div className="flex shrink-0 items-center gap-2">
                        {skill.level !== null ? (
                          <span className="font-mono text-xs text-ink-muted">
                            {skill.level}%
                          </span>
                        ) : null}
                        <Badge
                          className={
                            skill.published ? "text-success" : "text-warning"
                          }
                        >
                          {skill.published ? "published" : "hidden"}
                        </Badge>
                        <Link href={`?edit=${skill.id}`} className={rowButton}>
                          Edit
                        </Link>
                        <form action={deleteSkill}>
                          <input type="hidden" name="id" value={skill.id} />
                          <ConfirmSubmitButton
                            confirmMessage={`Delete "${skill.name}" permanently?`}
                          >
                            Delete
                          </ConfirmSubmitButton>
                        </form>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          ))}
        </div>
      )}

      <Card className="max-w-2xl p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="technical-label">
            {editing ? "Edit skill" : "Add skill"}
          </h2>
          {editing ? (
            <Link
              href="/admin/skills"
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              Cancel
            </Link>
          ) : null}
        </div>
        <SkillForm
          key={editing?.id ?? "new"}
          action={editing ? updateSkill : createSkill}
          submitLabel={editing ? "Save changes" : "Add skill"}
          defaults={
            editing
              ? {
                  id: editing.id,
                  category: editing.category,
                  name: editing.name,
                  level: editing.level,
                  published: editing.published,
                }
              : undefined
          }
        />
      </Card>
    </>
  );
}
