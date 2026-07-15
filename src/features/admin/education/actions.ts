"use server";

import { revalidatePath } from "next/cache";

import { z } from "zod";

import type { AdminActionState } from "@/features/admin/action-state";
import { requireAdmin } from "@/features/admin/auth";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const educationSchema = z
  .object({
    institution: z.string().trim().min(1, "Institution is required.").max(120),
    degree: z.string().trim().min(1, "Degree is required.").max(120),
    field: z.string().trim(),
    location: z.string().nullable(),
    startDate: z.string().regex(ISO_DATE, "Start date is required."),
    endDate: z.string().regex(ISO_DATE).nullable(),
    details: z.string().trim(),
    published: z.boolean(),
  })
  .refine((values) => !values.endDate || values.endDate >= values.startDate, {
    message: "End date must be after the start date.",
  });

type ParsedEducation =
  { ok: true; row: Record<string, unknown> } | { ok: false; error: string };

function parseEducationForm(formData: FormData): ParsedEducation {
  const text = (key: string) => String(formData.get(key) ?? "").trim();

  const parsed = educationSchema.safeParse({
    institution: text("institution"),
    degree: text("degree"),
    field: text("field"),
    location: text("location") || null,
    startDate: text("startDate"),
    endDate: text("endDate") || null,
    details: text("details"),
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
      institution: values.institution,
      degree: values.degree,
      field: values.field,
      location: values.location,
      start_date: values.startDate,
      end_date: values.endDate,
      details: values.details,
      published: values.published,
    },
  };
}

function refreshEducation() {
  revalidatePath("/about");
  revalidatePath("/admin/education");
}

export async function createEducation(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const parsed = parseEducationForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { count } = await supabase
    .from("education")
    .select("*", { count: "exact", head: true });

  const { error } = await supabase
    .from("education")
    .insert({ ...parsed.row, sort_order: count ?? 0 });
  if (error)
    return { status: "error", message: `Create failed: ${error.message}` };

  refreshEducation();
  return { status: "saved" };
}

export async function updateEducation(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return { status: "error", message: "Missing education id." };

  const parsed = parseEducationForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { error } = await supabase
    .from("education")
    .update(parsed.row)
    .eq("id", id);
  if (error)
    return { status: "error", message: `Save failed: ${error.message}` };

  refreshEducation();
  return { status: "saved" };
}

export async function deleteEducation(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing education id.");

  const { error } = await supabase.from("education").delete().eq("id", id);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  refreshEducation();
}

export async function moveEducation(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;

  const { data: rows, error } = await supabase
    .from("education")
    .select("id, sort_order")
    .order("sort_order")
    .order("start_date", { ascending: false });
  if (error || !rows) throw new Error(`Reorder failed: ${error?.message}`);

  const index = rows.findIndex((row) => row.id === id);
  const neighbor = rows[index + direction];
  if (index === -1 || !neighbor) return;

  const results = await Promise.all([
    supabase
      .from("education")
      .update({ sort_order: index + direction })
      .eq("id", id),
    supabase
      .from("education")
      .update({ sort_order: index })
      .eq("id", neighbor.id),
  ]);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(`Reorder failed: ${failed.error.message}`);

  refreshEducation();
}
