"use server";

import { revalidatePath } from "next/cache";

import { z } from "zod";

import type { AdminActionState } from "@/features/admin/action-state";
import { requireAdmin } from "@/features/admin/auth";

const skillSchema = z.object({
  category: z.string().trim().min(1, "Category is required.").max(60),
  name: z.string().trim().min(1, "Name is required.").max(80),
  level: z.coerce.number().int().min(0).max(100).nullable(),
  published: z.boolean(),
});

type ParsedSkill =
  { ok: true; row: Record<string, unknown> } | { ok: false; error: string };

function parseSkillForm(formData: FormData): ParsedSkill {
  const text = (key: string) => String(formData.get(key) ?? "").trim();

  const parsed = skillSchema.safeParse({
    category: text("category"),
    name: text("name"),
    level: text("level") === "" ? null : text("level"),
    published: formData.get("published") === "on",
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input.",
    };
  }
  return { ok: true, row: parsed.data };
}

function refreshSkills() {
  revalidatePath("/about");
  revalidatePath("/admin/skills");
}

export async function createSkill(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const parsed = parseSkillForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { count } = await supabase
    .from("skills")
    .select("*", { count: "exact", head: true })
    .eq("category", parsed.row.category as string);

  const { error } = await supabase
    .from("skills")
    .insert({ ...parsed.row, sort_order: count ?? 0 });
  if (error)
    return { status: "error", message: `Create failed: ${error.message}` };

  refreshSkills();
  return { status: "saved" };
}

export async function updateSkill(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return { status: "error", message: "Missing skill id." };

  const parsed = parseSkillForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { error } = await supabase
    .from("skills")
    .update(parsed.row)
    .eq("id", id);
  if (error)
    return { status: "error", message: `Save failed: ${error.message}` };

  refreshSkills();
  return { status: "saved" };
}

export async function deleteSkill(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing skill id.");

  const { error } = await supabase.from("skills").delete().eq("id", id);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  refreshSkills();
}

/** Reorders a skill within its own category. */
export async function moveSkill(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const category = String(formData.get("category") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;

  const { data: rows, error } = await supabase
    .from("skills")
    .select("id, sort_order")
    .eq("category", category)
    .order("sort_order");
  if (error || !rows) throw new Error(`Reorder failed: ${error?.message}`);

  const index = rows.findIndex((row) => row.id === id);
  const neighbor = rows[index + direction];
  if (index === -1 || !neighbor) return;

  const results = await Promise.all([
    supabase
      .from("skills")
      .update({ sort_order: index + direction })
      .eq("id", id),
    supabase.from("skills").update({ sort_order: index }).eq("id", neighbor.id),
  ]);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(`Reorder failed: ${failed.error.message}`);

  refreshSkills();
}
