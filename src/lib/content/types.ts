import { z } from "zod";

/**
 * Domain model for all site content.
 *
 * These schemas are the contract between the data layer and the UI:
 * every repository implementation (Supabase or static) must produce values
 * that parse against them. Dates cross the RSC boundary as ISO strings.
 */

const isoDate = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}/, "expected ISO date (YYYY-MM-DD)");

// ─────────────────────────────────────────────────────────────────────────────
// Images
// ─────────────────────────────────────────────────────────────────────────────

export const contentImageSchema = z.object({
  /** Absolute URL (Supabase Storage) or root-relative public path. */
  src: z.string().min(1),
  alt: z.string(),
  caption: z.string().nullable(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
export type ContentImage = z.infer<typeof contentImageSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Singleton settings (stored as JSON in `site_settings`)
// ─────────────────────────────────────────────────────────────────────────────

export const socialLinksSchema = z.object({
  github: z.url().optional(),
  linkedin: z.url().optional(),
  x: z.url().optional(),
  youtube: z.url().optional(),
});
export type SocialLinks = z.infer<typeof socialLinksSchema>;

export const profileSchema = z.object({
  fullName: z.string().min(1),
  headline: z.string().min(1),
  shortBio: z.string(),
  /** Markdown. */
  longBio: z.string(),
  missionStatement: z.string(),
  location: z.string(),
  email: z.email(),
  phone: z.string().nullable(),
  availability: z.string(),
  languages: z.array(z.object({ name: z.string(), level: z.string() })),
  /** Current areas of study and practice, shown as "Current focus". */
  focusAreas: z.array(z.string()),
  socials: socialLinksSchema,
  resumeUrl: z.string().nullable(),
});
export type Profile = z.infer<typeof profileSchema>;

export const heroContentSchema = z.object({
  eyebrow: z.string(),
  specialties: z.array(z.string()).max(6),
});
export type HeroContent = z.infer<typeof heroContentSchema>;

export const metricSchema = z.object({
  label: z.string(),
  value: z.string(),
  hint: z.string().optional(),
});
export type Metric = z.infer<typeof metricSchema>;

export const principleSchema = z.object({
  title: z.string(),
  description: z.string(),
});
export type Principle = z.infer<typeof principleSchema>;

export const awardSchema = z.object({
  title: z.string(),
  issuer: z.string().nullable(),
  year: z.string().nullable(),
});
export type Award = z.infer<typeof awardSchema>;

export const workshopSchema = z.object({
  title: z.string(),
  organizer: z.string(),
});
export type Workshop = z.infer<typeof workshopSchema>;

/** Keys of the `site_settings` table. */
export const SETTING_KEYS = {
  profile: "profile",
  hero: "hero",
  metrics: "metrics",
  philosophy: "philosophy",
  awards: "awards",
  workshops: "workshops",
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Collections
// ─────────────────────────────────────────────────────────────────────────────

export const skillSchema = z.object({
  id: z.string(),
  category: z.string(),
  name: z.string(),
  /** Proficiency 0–100; null renders as an unrated capability. */
  level: z.number().int().min(0).max(100).nullable(),
  sortOrder: z.number().int(),
});
export type Skill = z.infer<typeof skillSchema>;

export const experienceKindSchema = z.enum(["work", "internship", "volunteer"]);
export type ExperienceKind = z.infer<typeof experienceKindSchema>;

export const experienceSchema = z.object({
  id: z.string(),
  kind: experienceKindSchema,
  role: z.string(),
  organization: z.string(),
  location: z.string().nullable(),
  startDate: isoDate,
  endDate: isoDate.nullable(),
  summary: z.string(),
  highlights: z.array(z.string()),
  technologies: z.array(z.string()),
});
export type Experience = z.infer<typeof experienceSchema>;

export const educationSchema = z.object({
  id: z.string(),
  institution: z.string(),
  degree: z.string(),
  field: z.string(),
  location: z.string().nullable(),
  startDate: isoDate,
  endDate: isoDate.nullable(),
  /** Markdown. */
  details: z.string(),
});
export type Education = z.infer<typeof educationSchema>;

export const certificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  issuer: z.string(),
  /** Null when the source CV lists no date — rendered without one. */
  issueDate: isoDate.nullable(),
  expiryDate: isoDate.nullable(),
  credentialId: z.string().nullable(),
  credentialUrl: z.string().nullable(),
});
export type Certification = z.infer<typeof certificationSchema>;

export const projectSummarySchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  tagline: z.string(),
  featured: z.boolean(),
  technologies: z.array(z.string()),
  coverImage: contentImageSchema.nullable(),
});
export type ProjectSummary = z.infer<typeof projectSummarySchema>;

export const projectDetailSchema = projectSummarySchema.extend({
  /** All long-form fields are Markdown. */
  problem: z.string(),
  solution: z.string(),
  architecture: z.string(),
  challenges: z.string(),
  lessonsLearned: z.string(),
  githubUrl: z.string().nullable(),
  liveUrl: z.string().nullable(),
  metrics: z.array(metricSchema),
  images: z.array(contentImageSchema),
  updatedAt: z.string(),
});
export type ProjectDetail = z.infer<typeof projectDetailSchema>;

export const galleryCategorySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  description: z.string(),
});
export type GalleryCategory = z.infer<typeof galleryCategorySchema>;

export const galleryImageSchema = contentImageSchema.extend({
  id: z.string(),
  categorySlug: z.string().nullable(),
  takenAt: isoDate.nullable(),
});
export type GalleryImage = z.infer<typeof galleryImageSchema>;
