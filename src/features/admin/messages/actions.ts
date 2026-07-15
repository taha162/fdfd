"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/features/admin/auth";

function messageId(formData: FormData): string {
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing message id.");
  return id;
}

function refreshInbox() {
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function setMessageRead(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();
  const read = formData.get("read") === "true";

  const { error } = await supabase
    .from("contact_messages")
    .update({ read_at: read ? new Date().toISOString() : null })
    .eq("id", messageId(formData));

  if (error) throw new Error(`Failed to update message: ${error.message}`);
  refreshInbox();
}

export async function deleteMessage(formData: FormData): Promise<void> {
  const { supabase } = await requireAdmin();

  const { error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", messageId(formData));

  if (error) throw new Error(`Failed to delete message: ${error.message}`);
  refreshInbox();
}
