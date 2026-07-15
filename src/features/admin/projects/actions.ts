"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import type { AdminActionState } from "@/features/admin/action-state";
import { requireAdmin } from "@/features/admin/auth";
import { prepareImageUpload } from "@/features/admin/media";

import { parseProjectForm, toProjectRow } from "./schema";

const BUCKET = "project-images";

export type ProjectActionState = AdminActionState;

/** Postgres unique-violation code (duplicate slug). */
const UNIQUE_VIOLATION = "23505";

function revalidateProjectPages(...slugs: (string | undefined)[]) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/projects");
  for (const slug of slugs) {
    if (slug) revalidatePath(`/projects/${slug}`);
  }
}

export async function createProject(
  _prev: ProjectActionState,
  formData: FormData,
): Promise<ProjectActionState> {
  const { supabase } = await requireAdmin();

  const parsed = parseProjectForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { count } = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true });

  const { data, error } = await supabase
    .from("projects")
    .insert({ ...toProjectRow(parsed.values), sort_order: count ?? 0 })
    .select("id")
    .single();

  if (error) {
    return {
      status: "error",
      message:
        error.code === UNIQUE_VIOLATION
          ? "That slug is already in use — pick another."
          : `Create failed: ${error.message}`,
    };
  }

  revalidateProjectPages(parsed.values.slug);
  redirect(`/admin/projects/${data.id}`);
}

export async function updateProject(
  _prev: ProjectActionState,
  formData: FormData,
): Promise<ProjectActionState> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) return { status: "error", message: "Missing project id." };

  const parsed = parseProjectForm(formData);
  if (!parsed.ok) return { status: "error", message: parsed.error };

  const { data: existing } = await supabase
    .from("projects")
    .select("slug")
    .eq("id", id)
    .maybeSingle();

  const { error } = await supabase
    .from("projects")
    .update(toProjectRow(parsed.values))
    .eq("id", id);

  if (error) {
    return {
      status: "error",
      message:
        error.code === UNIQUE_VIOLATION
          ? "That slug is already in use — pick another."
          : `Save failed: ${error.message}`,
    };
  }

  revalidateProjectPages(existing?.slug, parsed.values.slug);
  return { status: "saved" };
}

export async function deleteProject(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing project id.");

  const { data: project } = await supabase
    .from("projects")
    .select("slug")
    .eq("id", id)
    .maybeSingle();

  // Remove stored media first; the row delete cascades to project_images.
  const { data: files } = await supabase.storage.from(BUCKET).list(id);
  if (files && files.length > 0) {
    await supabase.storage
      .from(BUCKET)
      .remove(files.map((file) => `${id}/${file.name}`));
  }

  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  revalidateProjectPages(project?.slug);
  redirect("/admin/projects");
}

export async function moveProject(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;

  const { data: rows, error } = await supabase
    .from("projects")
    .select("id, sort_order")
    .order("sort_order")
    .order("created_at");
  if (error || !rows) throw new Error(`Reorder failed: ${error?.message}`);

  const index = rows.findIndex((row) => row.id === id);
  const neighbor = rows[index + direction];
  if (index === -1 || !neighbor) return; // already at the edge

  // Normalized positions (index-based) survive duplicate sort_order values.
  const [a, b] = [rows[index], neighbor];
  const results = await Promise.all([
    supabase
      .from("projects")
      .update({ sort_order: index + direction })
      .eq("id", a.id),
    supabase.from("projects").update({ sort_order: index }).eq("id", b.id),
  ]);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(`Reorder failed: ${failed.error.message}`);

  revalidateProjectPages();
}

export async function uploadProjectImage(
  _prev: ProjectActionState,
  formData: FormData,
): Promise<ProjectActionState> {
  const { supabase } = await requireAdmin();

  const projectId = String(formData.get("projectId") ?? "");
  const alt = String(formData.get("alt") ?? "").trim();
  if (!projectId) return { status: "error", message: "Missing project id." };
  if (!alt) {
    return {
      status: "error",
      message: "Alt text is required — describe what the image shows.",
    };
  }

  const validation = await prepareImageUpload(formData.get("file"));
  if (!validation.ok) return { status: "error", message: validation.error };
  const { upload } = validation;

  const storagePath = `${projectId}/${upload.fileName}`;
  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(storagePath, upload.bytes, {
      contentType: upload.contentType,
      cacheControl: "31536000",
    });
  if (uploadError)
    return {
      status: "error",
      message: `Upload failed: ${uploadError.message}`,
    };

  const { count } = await supabase
    .from("project_images")
    .select("*", { count: "exact", head: true })
    .eq("project_id", projectId);

  const { error: insertError } = await supabase.from("project_images").insert({
    project_id: projectId,
    storage_path: storagePath,
    alt,
    caption: String(formData.get("caption") ?? "").trim() || null,
    width: upload.width,
    height: upload.height,
    sort_order: count ?? 0,
  });
  if (insertError) {
    // Roll back the orphaned file so storage and database stay consistent.
    await supabase.storage.from(BUCKET).remove([storagePath]);
    return {
      status: "error",
      message: `Saving image failed: ${insertError.message}`,
    };
  }

  const { data: project } = await supabase
    .from("projects")
    .select("slug")
    .eq("id", projectId)
    .maybeSingle();
  revalidateProjectPages(project?.slug);
  revalidatePath(`/admin/projects/${projectId}`);
  return { status: "saved" };
}

export async function deleteProjectImage(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const imageId = String(formData.get("imageId") ?? "");
  if (!imageId) throw new Error("Missing image id.");

  const { data: image } = await supabase
    .from("project_images")
    .select("storage_path, project_id, projects (slug)")
    .eq("id", imageId)
    .maybeSingle();
  if (!image) return;

  await supabase.storage.from(BUCKET).remove([image.storage_path]);
  const { error } = await supabase
    .from("project_images")
    .delete()
    .eq("id", imageId);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  const project = image.projects as unknown as { slug: string } | null;
  revalidateProjectPages(project?.slug);
  revalidatePath(`/admin/projects/${image.project_id}`);
}

export async function moveProjectImage(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const imageId = String(formData.get("imageId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  const direction = formData.get("direction") === "up" ? -1 : 1;

  const { data: rows, error } = await supabase
    .from("project_images")
    .select("id, sort_order")
    .eq("project_id", projectId)
    .order("sort_order");
  if (error || !rows) throw new Error(`Reorder failed: ${error?.message}`);

  const index = rows.findIndex((row) => row.id === imageId);
  const neighbor = rows[index + direction];
  if (index === -1 || !neighbor) return;

  const results = await Promise.all([
    supabase
      .from("project_images")
      .update({ sort_order: index + direction })
      .eq("id", imageId),
    supabase
      .from("project_images")
      .update({ sort_order: index })
      .eq("id", neighbor.id),
  ]);
  const failed = results.find((result) => result.error);
  if (failed?.error) throw new Error(`Reorder failed: ${failed.error.message}`);

  const { data: project } = await supabase
    .from("projects")
    .select("slug")
    .eq("id", projectId)
    .maybeSingle();
  revalidateProjectPages(project?.slug);
  revalidatePath(`/admin/projects/${projectId}`);
}
