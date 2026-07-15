"use server";

import { revalidatePath } from "next/cache";

import { z } from "zod";

import type { AdminActionState } from "@/features/admin/action-state";
import { requireAdmin } from "@/features/admin/auth";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const certificationSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(160),
  issuer: z.string().trim().min(1, "Issuer is required.").max(120),
  issueDate: z.string().regex(ISO_DATE).nullable(),
  expiryDate: z.string().regex(ISO_DATE).nullable(),
  credentialId: z.string().nullable(),
  credentialUrl: z.url("Credential link must be a valid URL.").nullable(),
  published: z.boolean(),
});

type ParsedCertification =
  { ok: true; row: Record<string, unknown> } | { ok: false; error: string };

function parseCertificationForm(formData: FormData): ParsedCertification {
  const text = (key: string) => String(formData.get(key) ?? "").trim();

  const parsed = certificationSchema.safeParse({
    title: text("title"),
    issuer: text("issuer"),
    issueDate: text("issueDate") || null,
    expiryDate: text("expiryDate") || null,
    credentialId: text("credentialId") || null,
    credentialUrl: text("credentialUrl") || null,
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input.",
    };
  }
  const values = parsed.data;
  return {
    ok: true,
    row: {
      title: values.title,
      issuer: values.issuer,
      issue_date: values.issueDate,
      expiry_date: values.expiryDate,
      credential_id: values.credentialId,
      credential_url: values.credentialUrl,
      published: values.published,
    },
  };
}

function refreshCertifications() {
  revalidatePath("/about");
  revalidatePath("/admin/certifications");
}

export async function createCertification(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const parsed = parseCertificationForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { count } = await supabase
    .from("certifications")
    .select("*", { count: "exact", head: true });

  const { error } = await supabase
    .from("certifications")
    .insert({ ...parsed.row, sort_order: count ?? 0 });
  if (error)
    return { status: "error", message: `Create failed: ${error.message}` };

  refreshCertifications();
  return { status: "saved" };
}

export async function updateCertification(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return { status: "error", message: "Missing certification id." };

  const parsed = parseCertificationForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { error } = await supabase
    .from("certifications")
    .update(parsed.row)
    .eq("id", id);
  if (error)
    return { status: "error", message: `Save failed: ${error.message}` };

  refreshCertifications();
  return { status: "saved" };
}

export async function deleteCertification(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing certification id.");

  const { error } = await supabase.from("certifications").delete().eq("id", id);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  refreshCertifications();
}

export async function moveCertification(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;

  const { data: rows, error } = await supabase
    .from("certifications")
    .select("id, sort_order")
    .order("sort_order");
  if (error || !rows) throw new Error(`Reorder failed: ${error?.message}`);

  const index = rows.findIndex((row) => row.id === id);
  const neighbor = rows[index + direction];
  if (index === -1 || !neighbor) return;

  const results = await Promise.all([
    supabase
      .from("certifications")
      .update({ sort_order: index + direction })
      .eq("id", id),
    supabase
      .from("certifications")
      .update({ sort_order: index })
      .eq("id", neighbor.id),
  ]);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(`Reorder failed: ${failed.error.message}`);

  refreshCertifications();
}
