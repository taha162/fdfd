import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";
import type { z } from "zod";

import { getSupabasePublicClient } from "@/lib/supabase/public-client";

import {
  defaultAwards,
  defaultHero,
  defaultMetrics,
  defaultPhilosophy,
  defaultProfile,
  defaultWorkshops,
} from "./content-data";
import type { ContentRepository } from "./repository";
import {
  awardSchema,
  certificationSchema,
  contentImageSchema,
  educationSchema,
  experienceSchema,
  galleryCategorySchema,
  galleryImageSchema,
  heroContentSchema,
  metricSchema,
  principleSchema,
  profileSchema,
  projectDetailSchema,
  projectSummarySchema,
  SETTING_KEYS,
  skillSchema,
  workshopSchema,
  type ContentImage,
} from "./types";

const BUCKETS = { projects: "project-images", gallery: "gallery" } as const;

// ─────────────────────────────────────────────────────────────────────────────
// Row shapes — the exact columns selected below. Replace with generated types
// (`supabase gen types typescript`) once a project is linked; the Zod parse
// after mapping guards correctness at runtime either way.
// ─────────────────────────────────────────────────────────────────────────────

interface ImageRow {
  storage_path: string;
  alt: string;
  caption: string | null;
  width: number;
  height: number;
  sort_order: number;
}

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  featured: boolean;
  technologies: string[];
  problem: string;
  solution: string;
  architecture: string;
  challenges: string;
  lessons_learned: string;
  github_url: string | null;
  live_url: string | null;
  metrics: unknown;
  updated_at: string;
  project_images: ImageRow[];
}

const PROJECT_SUMMARY_COLUMNS =
  "id, slug, title, tagline, featured, technologies, " +
  "project_images (storage_path, alt, caption, width, height, sort_order)";

const PROJECT_DETAIL_COLUMNS =
  "id, slug, title, tagline, featured, technologies, problem, solution, architecture, " +
  "challenges, lessons_learned, github_url, live_url, metrics, updated_at, " +
  "project_images (storage_path, alt, caption, width, height, sort_order)";

/**
 * Production repository reading published content from Supabase.
 *
 * Queries fail loudly (thrown errors surface in the route error boundary);
 * singleton settings fall back to placeholders with a logged warning so a
 * partially-seeded database degrades gracefully instead of taking the site
 * down.
 */
export class SupabaseContentRepository implements ContentRepository {
  private get client(): SupabaseClient {
    return getSupabasePublicClient();
  }

  private publicUrl(bucket: string, path: string): string {
    return this.client.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  }

  private mapImage(bucket: string, row: ImageRow): ContentImage {
    return contentImageSchema.parse({
      src: this.publicUrl(bucket, row.storage_path),
      alt: row.alt,
      caption: row.caption,
      width: row.width,
      height: row.height,
    });
  }

  private sortedImages(bucket: string, rows: ImageRow[]): ContentImage[] {
    return [...rows]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((row) => this.mapImage(bucket, row));
  }

  private async getSetting<S extends z.ZodType>(
    key: string,
    schema: S,
    fallback: z.infer<S>,
  ): Promise<z.infer<S>> {
    const { data, error } = await this.client
      .from("site_settings")
      .select("value")
      .eq("key", key)
      .maybeSingle();

    if (error)
      throw new Error(
        `site_settings read failed for "${key}": ${error.message}`,
      );
    if (!data) {
      console.warn(
        `site_settings key "${key}" is missing — serving placeholder content.`,
      );
      return fallback;
    }

    const parsed = schema.safeParse(data.value);
    if (!parsed.success) {
      console.warn(
        `site_settings key "${key}" failed validation — serving placeholder content.`,
      );
      return fallback;
    }
    return parsed.data;
  }

  async getProfile() {
    return this.getSetting(SETTING_KEYS.profile, profileSchema, defaultProfile);
  }

  async getHero() {
    return this.getSetting(SETTING_KEYS.hero, heroContentSchema, defaultHero);
  }

  async getMetrics() {
    return this.getSetting(
      SETTING_KEYS.metrics,
      metricSchema.array(),
      defaultMetrics,
    );
  }

  async getPhilosophy() {
    return this.getSetting(
      SETTING_KEYS.philosophy,
      principleSchema.array(),
      defaultPhilosophy,
    );
  }

  async getAwards() {
    return this.getSetting(
      SETTING_KEYS.awards,
      awardSchema.array(),
      defaultAwards,
    );
  }

  async getWorkshops() {
    return this.getSetting(
      SETTING_KEYS.workshops,
      workshopSchema.array(),
      defaultWorkshops,
    );
  }

  async getSkills() {
    const { data, error } = await this.client
      .from("skills")
      .select("id, category, name, level, sort_order")
      .eq("published", true)
      .order("category")
      .order("sort_order");

    if (error) throw new Error(`skills read failed: ${error.message}`);
    return data.map((row) =>
      skillSchema.parse({
        id: row.id,
        category: row.category,
        name: row.name,
        level: row.level,
        sortOrder: row.sort_order,
      }),
    );
  }

  async getExperiences() {
    const { data, error } = await this.client
      .from("experiences")
      .select(
        "id, kind, role, organization, location, start_date, end_date, summary, highlights, technologies",
      )
      .eq("published", true)
      .order("sort_order")
      .order("start_date", { ascending: false });

    if (error) throw new Error(`experiences read failed: ${error.message}`);
    return data.map((row) =>
      experienceSchema.parse({
        id: row.id,
        kind: row.kind,
        role: row.role,
        organization: row.organization,
        location: row.location,
        startDate: row.start_date,
        endDate: row.end_date,
        summary: row.summary,
        highlights: row.highlights,
        technologies: row.technologies,
      }),
    );
  }

  async getEducation() {
    const { data, error } = await this.client
      .from("education")
      .select(
        "id, institution, degree, field, location, start_date, end_date, details",
      )
      .eq("published", true)
      .order("sort_order")
      .order("start_date", { ascending: false });

    if (error) throw new Error(`education read failed: ${error.message}`);
    return data.map((row) =>
      educationSchema.parse({
        id: row.id,
        institution: row.institution,
        degree: row.degree,
        field: row.field,
        location: row.location,
        startDate: row.start_date,
        endDate: row.end_date,
        details: row.details,
      }),
    );
  }

  async getCertifications() {
    const { data, error } = await this.client
      .from("certifications")
      .select(
        "id, title, issuer, issue_date, expiry_date, credential_id, credential_url",
      )
      .eq("published", true)
      .order("sort_order")
      .order("issue_date", { ascending: false });

    if (error) throw new Error(`certifications read failed: ${error.message}`);
    return data.map((row) =>
      certificationSchema.parse({
        id: row.id,
        title: row.title,
        issuer: row.issuer,
        issueDate: row.issue_date,
        expiryDate: row.expiry_date,
        credentialId: row.credential_id,
        credentialUrl: row.credential_url,
      }),
    );
  }

  private mapProjectSummary(row: ProjectRow) {
    const images = this.sortedImages(BUCKETS.projects, row.project_images);
    return projectSummarySchema.parse({
      id: row.id,
      slug: row.slug,
      title: row.title,
      tagline: row.tagline,
      featured: row.featured,
      technologies: row.technologies,
      coverImage: images[0] ?? null,
    });
  }

  async getProjectSummaries() {
    const { data, error } = await this.client
      .from("projects")
      .select(PROJECT_SUMMARY_COLUMNS)
      .eq("status", "published")
      .order("sort_order");

    if (error) throw new Error(`projects read failed: ${error.message}`);
    return (data as unknown as ProjectRow[]).map((row) =>
      this.mapProjectSummary(row),
    );
  }

  async getFeaturedProjects() {
    const { data, error } = await this.client
      .from("projects")
      .select(PROJECT_SUMMARY_COLUMNS)
      .eq("status", "published")
      .eq("featured", true)
      .order("sort_order")
      .limit(3);

    if (error)
      throw new Error(`featured projects read failed: ${error.message}`);
    return (data as unknown as ProjectRow[]).map((row) =>
      this.mapProjectSummary(row),
    );
  }

  async getProjectBySlug(slug: string) {
    const { data, error } = await this.client
      .from("projects")
      .select(PROJECT_DETAIL_COLUMNS)
      .eq("status", "published")
      .eq("slug", slug)
      .maybeSingle();

    if (error)
      throw new Error(`project "${slug}" read failed: ${error.message}`);
    if (!data) return null;

    const row = data as unknown as ProjectRow;
    const images = this.sortedImages(BUCKETS.projects, row.project_images);

    return projectDetailSchema.parse({
      id: row.id,
      slug: row.slug,
      title: row.title,
      tagline: row.tagline,
      featured: row.featured,
      technologies: row.technologies,
      coverImage: images[0] ?? null,
      problem: row.problem,
      solution: row.solution,
      architecture: row.architecture,
      challenges: row.challenges,
      lessonsLearned: row.lessons_learned,
      githubUrl: row.github_url,
      liveUrl: row.live_url,
      metrics: metricSchema.array().catch([]).parse(row.metrics),
      images,
      updatedAt: row.updated_at,
    });
  }

  async getProjectSlugs() {
    const { data, error } = await this.client
      .from("projects")
      .select("slug")
      .eq("status", "published");

    if (error) throw new Error(`project slugs read failed: ${error.message}`);
    return data.map((row) => row.slug as string);
  }

  async getGalleryCategories() {
    const { data, error } = await this.client
      .from("gallery_categories")
      .select("id, slug, name, description")
      .order("sort_order");

    if (error)
      throw new Error(`gallery categories read failed: ${error.message}`);
    return data.map((row) => galleryCategorySchema.parse(row));
  }

  async getGalleryImages() {
    const { data, error } = await this.client
      .from("gallery_images")
      .select(
        "id, storage_path, alt, caption, width, height, taken_at, sort_order, " +
          "gallery_categories (slug)",
      )
      .eq("published", true)
      .order("sort_order");

    if (error) throw new Error(`gallery images read failed: ${error.message}`);

    interface GalleryImageRow {
      id: string;
      storage_path: string;
      alt: string;
      caption: string | null;
      width: number;
      height: number;
      taken_at: string | null;
      gallery_categories: { slug: string } | null;
    }

    return (data as unknown as GalleryImageRow[]).map((row) =>
      galleryImageSchema.parse({
        id: row.id,
        src: this.publicUrl(BUCKETS.gallery, row.storage_path),
        alt: row.alt,
        caption: row.caption,
        width: row.width,
        height: row.height,
        categorySlug: row.gallery_categories?.slug ?? null,
        takenAt: row.taken_at,
      }),
    );
  }
}
