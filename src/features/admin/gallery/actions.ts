"use server";

import { revalidatePath } from "next/cache";

import { z } from "zod";

import type { AdminActionState } from "@/features/admin/action-state";
import { requireAdmin } from "@/features/admin/auth";
import { prepareImageUpload } from "@/features/admin/media";

const BUCKET = "gallery";
const UNIQUE_VIOLATION = "23505";

function refreshGallery() {
  revalidatePath("/gallery");
  revalidatePath("/admin/gallery");
}

const categorySchema = z.object({
  name: z.string().trim().min(1, "Category name is required.").max(80),
  slug: z
    .string()
    .trim()
    .regex(
      /^[a-z0-9]+(-[a-z0-9]+)*$/,
      "Slug must be lowercase words separated by hyphens.",
    ),
  description: z.string().trim(),
});

export async function createGalleryCategory(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const parsed = categorySchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    description: formData.get("description") ?? "",
  });
  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Invalid input.",
    };
  }

  const { count } = await supabase
    .from("gallery_categories")
    .select("*", { count: "exact", head: true });

  const { error } = await supabase
    .from("gallery_categories")
    .insert({ ...parsed.data, sort_order: count ?? 0 });

  if (error) {
    return {
      status: "error",
      message:
        error.code === UNIQUE_VIOLATION
          ? "That slug is already in use — pick another."
          : `Create failed: ${error.message}`,
    };
  }

  refreshGallery();
  return { status: "saved" };
}

export async function deleteGalleryCategory(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing category id.");

  // Images keep existing (category_id becomes null via ON DELETE SET NULL).
  const { error } = await supabase
    .from("gallery_categories")
    .delete()
    .eq("id", id);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  refreshGallery();
}

export async function uploadGalleryImage(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const alt = String(formData.get("alt") ?? "").trim();
  if (!alt) {
    return {
      status: "error",
      message: "Alt text is required — describe what the image shows.",
    };
  }

  const takenAtRaw = String(formData.get("takenAt") ?? "").trim();
  if (takenAtRaw && !/^\d{4}-\d{2}-\d{2}$/.test(takenAtRaw)) {
    return { status: "error", message: "Date must be in YYYY-MM-DD format." };
  }

  const validation = await prepareImageUpload(formData.get("file"));
  if (!validation.ok) return { status: "error", message: validation.error };
  const { upload } = validation;

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(upload.fileName, upload.bytes, {
      contentType: upload.contentType,
      cacheControl: "31536000",
    });
  if (uploadError)
    return {
      status: "error",
      message: `Upload failed: ${uploadError.message}`,
    };

  const { count } = await supabase
    .from("gallery_images")
    .select("*", { count: "exact", head: true });

  const categoryId = String(formData.get("categoryId") ?? "");
  const { error: insertError } = await supabase.from("gallery_images").insert({
    storage_path: upload.fileName,
    alt,
    caption: String(formData.get("caption") ?? "").trim() || null,
    category_id: categoryId || null,
    taken_at: takenAtRaw || null,
    width: upload.width,
    height: upload.height,
    sort_order: count ?? 0,
  });
  if (insertError) {
    await supabase.storage.from(BUCKET).remove([upload.fileName]);
    return {
      status: "error",
      message: `Saving image failed: ${insertError.message}`,
    };
  }

  refreshGallery();
  return { status: "saved" };
}

export async function deleteGalleryImage(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing image id.");

  const { data: image } = await supabase
    .from("gallery_images")
    .select("storage_path")
    .eq("id", id)
    .maybeSingle();
  if (!image) return;

  await supabase.storage.from(BUCKET).remove([image.storage_path]);
  const { error } = await supabase.from("gallery_images").delete().eq("id", id);
  if (error) throw new Error(`Delete failed: ${error.message}`);

  refreshGallery();
}
