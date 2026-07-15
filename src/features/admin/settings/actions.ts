"use server";

import { revalidatePath } from "next/cache";

import type { z } from "zod";

import type { AdminActionState } from "@/features/admin/action-state";
import { requireAdmin } from "@/features/admin/auth";
import {
  awardSchema,
  heroContentSchema,
  metricSchema,
  principleSchema,
  profileSchema,
  SETTING_KEYS,
  workshopSchema,
} from "@/lib/content";

/** JSON-editable settings and their validation schemas. */
const JSON_SETTING_SCHEMAS: Record<string, z.ZodType> = {
  [SETTING_KEYS.metrics]: metricSchema.array(),
  [SETTING_KEYS.philosophy]: principleSchema.array(),
  [SETTING_KEYS.awards]: awardSchema.array(),
  [SETTING_KEYS.workshops]: workshopSchema.array(),
};

async function upsertSetting(
  key: string,
  value: unknown,
): Promise<AdminActionState> {
  const { supabase } = await requireAdmin();

  const { error } = await supabase.from("site_settings").upsert({ key, value });
  if (error)
    return { status: "error", message: `Save failed: ${error.message}` };

  // Settings feed the layout (header/footer/metadata), so refresh everything.
  revalidatePath("/", "layout");
  return { status: "saved" };
}

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function lines(formData: FormData, key: string): string[] {
  return text(formData, key)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function optional(formData: FormData, key: string): string | undefined {
  const value = text(formData, key);
  return value === "" ? undefined : value;
}

export async function saveProfile(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const languages = lines(formData, "languages").map((line) => {
    const [name, level] = line.split("=").map((part) => part.trim());
    return { name: name ?? "", level: level ?? "" };
  });
  if (languages.some((language) => !language.name || !language.level)) {
    return {
      status: "error",
      message: 'Each language line must look like "Arabic = Native".',
    };
  }

  const parsed = profileSchema.safeParse({
    fullName: text(formData, "fullName"),
    headline: text(formData, "headline"),
    shortBio: text(formData, "shortBio"),
    longBio: String(formData.get("longBio") ?? ""),
    missionStatement: text(formData, "missionStatement"),
    location: text(formData, "location"),
    email: text(formData, "email"),
    phone: optional(formData, "phone") ?? null,
    availability: text(formData, "availability"),
    languages,
    focusAreas: lines(formData, "focusAreas"),
    socials: {
      github: optional(formData, "github"),
      linkedin: optional(formData, "linkedin"),
      x: optional(formData, "x"),
      youtube: optional(formData, "youtube"),
    },
    resumeUrl: optional(formData, "resumeUrl") ?? null,
  });

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return {
      status: "error",
      message: issue
        ? `${issue.path.join(".")}: ${issue.message}`
        : "Invalid input.",
    };
  }

  return upsertSetting(SETTING_KEYS.profile, parsed.data);
}

export async function saveHero(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const parsed = heroContentSchema.safeParse({
    eyebrow: text(formData, "eyebrow"),
    specialties: lines(formData, "specialties"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ?? "Invalid input (max 6 specialties).",
    };
  }

  return upsertSetting(SETTING_KEYS.hero, parsed.data);
}

export async function saveJsonSetting(
  _prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const key = text(formData, "key");
  const schema = JSON_SETTING_SCHEMAS[key];
  if (!schema) return { status: "error", message: `Unknown setting "${key}".` };

  let value: unknown;
  try {
    value = JSON.parse(String(formData.get("value") ?? ""));
  } catch {
    return {
      status: "error",
      message: "Invalid JSON — check for missing commas or quotes.",
    };
  }

  const parsed = schema.safeParse(value);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return {
      status: "error",
      message: issue
        ? `${issue.path.join(".") || "value"}: ${issue.message}`
        : "Invalid shape.",
    };
  }

  return upsertSetting(key, parsed.data);
}
