import { z } from "zod";

import { metricSchema } from "@/lib/content";

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export const projectFormSchema = z.object({
  title: z.string().trim().min(1, "Title is required.").max(120),
  slug: z
    .string()
    .trim()
    .regex(
      SLUG_PATTERN,
      "Slug must be lowercase words separated by hyphens (e.g. my-project).",
    ),
  tagline: z.string().trim().max(300, "Keep the tagline under 300 characters."),
  status: z.enum(["draft", "published"]),
  featured: z.boolean(),
  technologies: z.array(z.string()),
  githubUrl: z.url("GitHub link must be a valid URL.").nullable(),
  liveUrl: z.url("Live demo link must be a valid URL.").nullable(),
  metrics: metricSchema.array(),
  problem: z.string(),
  solution: z.string(),
  architecture: z.string(),
  challenges: z.string(),
  lessonsLearned: z.string(),
});

export type ProjectFormValues = z.infer<typeof projectFormSchema>;

export type ParsedProjectForm =
  { ok: true; values: ProjectFormValues } | { ok: false; error: string };

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "");
}

function nullableUrl(formData: FormData, key: string): string | null {
  const value = text(formData, key).trim();
  return value === "" ? null : value;
}

/** FormData → validated project values, with a human-readable first error. */
export function parseProjectForm(formData: FormData): ParsedProjectForm {
  let metrics: unknown = [];
  const metricsRaw = text(formData, "metrics").trim();
  if (metricsRaw) {
    try {
      metrics = JSON.parse(metricsRaw);
    } catch {
      return {
        ok: false,
        error:
          'Metrics must be valid JSON, e.g. [{ "label": "Issues", "value": "3" }].',
      };
    }
  }

  const parsed = projectFormSchema.safeParse({
    title: text(formData, "title"),
    slug: text(formData, "slug"),
    tagline: text(formData, "tagline"),
    status: text(formData, "status"),
    featured: formData.get("featured") === "on",
    technologies: text(formData, "technologies")
      .split(",")
      .map((entry) => entry.trim())
      .filter(Boolean),
    githubUrl: nullableUrl(formData, "githubUrl"),
    liveUrl: nullableUrl(formData, "liveUrl"),
    metrics,
    problem: text(formData, "problem"),
    solution: text(formData, "solution"),
    architecture: text(formData, "architecture"),
    challenges: text(formData, "challenges"),
    lessonsLearned: text(formData, "lessonsLearned"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Invalid input.",
    };
  }
  return { ok: true, values: parsed.data };
}

/** Camel-cased form values → snake_cased projects table columns. */
export function toProjectRow(values: ProjectFormValues) {
  return {
    title: values.title,
    slug: values.slug,
    tagline: values.tagline,
    status: values.status,
    featured: values.featured,
    technologies: values.technologies,
    github_url: values.githubUrl,
    live_url: values.liveUrl,
    metrics: values.metrics,
    problem: values.problem,
    solution: values.solution,
    architecture: values.architecture,
    challenges: values.challenges,
    lessons_learned: values.lessonsLearned,
  };
}
