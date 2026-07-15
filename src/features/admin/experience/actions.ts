"use server";

import { revalidatePath } from "next/cache";

import { z } from "zod";

import type { AdminActionState } from "@/features/admin/action-state";
import { requireAdmin } from "@/features/admin/auth";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const experienceSchema = z
  .object({
    kind: z.enum(["work", "internship", "volunteer"]),
    role: z.string().trim().min(1, "Role is required.").max(120),
    organization: z
      .string()
      .trim()
      .min(1, "Organization is required.")
      .max(120),
    location: z.string().nullable(),
    startDate: z.string().regex(ISO_DATE, "Start date is required."),
    endDate: z.string().regex(ISO_DATE).nullable(),
    summary: z.string().trim(),
    highlights: z.array(z.string()),
    technologies: z.array(z.string()),
    published: z.boolean(),
  })
  .refine((values) => !values.endDate || values.endDate >= values.startDate, {
    message: "End date must be after the start date.",
  });

type ParsedExperience =
  { ok: true; row: Record<string, unknown> } | { ok: false; error: string };

function parseExperienceForm(formData: FormData): ParsedExperience {
  const text = (key: string) => String(formData.get(key) ?? "").trim();

  const parsed = experienceSchema.safeParse({
    kind: text("kind"),
    role: text("role"),
    organization: text("organization"),
    location: text("location") || null,
    startDate: text("startDate"),
    endDate: text("endDate") || null,
    summary: text("summary"),
    highlights: String(formData.get("highlights") ?? "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
    technologies: text("technologies")
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean),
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
      kind: values.kind,
      role: values.role,
      organization: values.organization,
      location: values.location,
      start_date: values.startDate,
      end_date: values.endDate,
      summary: values.summary,
      highlights: values.highlights,
      technologies: values.technologies,
      published: values.published,
    },
  };
}

function refreshExperience() {
  revalidatePath("/");
  revalidatePath("/experience");
  revalidatePath("/admin/experience");
}

export async function createExperience(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const parsed = parseExperienceForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { count } = await supabase
    .from("experiences")
    .select("*", { count: "exact", head: true });

  const { error } = await supabase
    .from("experiences")
    .insert({ ...parsed.row, sort_order: count ?? 0 });
  if (error)
    return { status: "error", message: `Create failed: ${error.message}` };

  refreshExperience();
  return { status: "saved" };
}

export async function updateExperience(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return { status: "error", message: "Missing experience id." };

  const parsed = parseExperienceForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { error } = await supabase
    .from("experiences")
    .update(parsed.row)
    .eq("id", id);
  if (error)
    return { status: "error", message: `Save failed: ${error.message}` };

  refreshExperience();
  return { status: "saved" };
}

export async function deleteExperience(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing experience id.");

  const { error } = await supabase.from("experiences").delete().eq("id", id);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  refreshExperience();
}

export async function moveExperience(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;

  const { data: rows, error } = await supabase
    .from("experiences")
    .select("id, sort_order")
    .order("sort_order")
    .order("start_date", { ascending: false });
  if (error || !rows) throw new Error(`Reorder failed: ${error?.message}`);

  const index = rows.findIndex((row) => row.id === id);
  const neighbor = rows[index + direction];
  if (index === -1 || !neighbor) return;

  const results = await Promise.all([
    supabase
      .from("experiences")
      .update({ sort_order: index + direction })
      .eq("id", id),
    supabase
      .from("experiences")
      .update({ sort_order: index })
      .eq("id", neighbor.id),
  ]);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(`Reorder failed: ${failed.error.message}`);

  refreshExperience();
}
