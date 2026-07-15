import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import {
  createCertification,
  deleteCertification,
  moveCertification,
  updateCertification,
} from "@/features/admin/certifications/actions";
import { CertificationForm } from "@/features/admin/certifications/certification-form";
import { ConfirmSubmitButton } from "@/features/admin/confirm-submit-button";
import { AdminPageHeader, EmptyState } from "@/features/admin/ui";

interface CertificationRow {
  id: string;
  title: string;
  issuer: string;
  issue_date: string | null;
  expiry_date: string | null;
  credential_id: string | null;
  credential_url: string | null;
  published: boolean;
}

const rowButton =
  "rounded px-1.5 py-0.5 font-mono text-sm text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30";

type AdminCertificationsPageProps = {
  searchParams: Promise<{ edit?: string }>;
};

export default async function AdminCertificationsPage({
  searchParams,
}: AdminCertificationsPageProps) {
  const { edit } = await searchParams;
  const { supabase } = await requireAdmin();

  const { data, error } = await supabase
    .from("certifications")
    .select(
      "id, title, issuer, issue_date, expiry_date, credential_id, credential_url, published",
    )
    .order("sort_order");
  if (error) throw new Error(`Failed to load certifications: ${error.message}`);

  const rows = data as unknown as CertificationRow[];
  const editing = edit ? rows.find((row) => row.id === edit) : undefined;

  return (
    <>
      <AdminPageHeader
        title="Certifications"
        description="Courses and certifications shown on the About page in this order."
      />

      {rows.length === 0 ? (
        <EmptyState>
          No certifications yet — add the first one below.
        </EmptyState>
      ) : (
        <Card className="mb-8">
          <ul className="divide-y divide-line">
            {rows.map((row, index) => (
              <li key={row.id} className="flex items-center gap-3 px-4 py-3">
                <span className="flex shrink-0 flex-col">
                  <form action={moveCertification} className="inline">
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
                  <form action={moveCertification} className="inline">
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
                    {row.title}
                  </p>
                  <p className="truncate text-xs text-ink-muted">
                    {row.issuer}
                    {row.issue_date ? (
                      <>
                        {" · "}
                        <span className="font-mono">
                          {row.issue_date.slice(0, 7)}
                        </span>
                      </>
                    ) : null}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Badge
                    className={row.published ? "text-success" : "text-warning"}
                  >
                    {row.published ? "published" : "hidden"}
                  </Badge>
                  <Link href={`?edit=${row.id}`} className={rowButton}>
                    Edit
                  </Link>
                  <form action={deleteCertification}>
                    <input type="hidden" name="id" value={row.id} />
                    <ConfirmSubmitButton
                      confirmMessage={`Delete "${row.title}" permanently?`}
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
            {editing ? "Edit certification" : "Add certification"}
          </h2>
          {editing ? (
            <Link
              href="/admin/certifications"
              className="text-sm text-ink-secondary transition-colors hover:text-ink"
            >
              Cancel
            </Link>
          ) : null}
        </div>
        <CertificationForm
          key={editing?.id ?? "new"}
          action={editing ? updateCertification : createCertification}
          submitLabel={editing ? "Save changes" : "Add certification"}
          defaults={
            editing
              ? {
                  id: editing.id,
                  title: editing.title,
                  issuer: editing.issuer,
                  issueDate: editing.issue_date,
                  expiryDate: editing.expiry_date,
                  credentialId: editing.credential_id,
                  credentialUrl: editing.credential_url,
                  published: editing.published,
                }
              : undefined
          }
        />
      </Card>
    </>
  );
}
