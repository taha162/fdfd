import type {
  Award,
  Certification,
  Education,
  Experience,
  GalleryCategory,
  GalleryImage,
  HeroContent,
  Metric,
  Principle,
  Profile,
  ProjectDetail,
  ProjectSummary,
  Skill,
  Workshop,
} from "./types";

/**
 * Data-access contract for public site content.
 *
 * Two implementations exist:
 *  • `SupabaseContentRepository` — production, backed by Postgres + Storage.
 *  • `StaticContentRepository`  — demo mode, serves placeholder content when
 *    Supabase is not configured, and keeps local development dependency-free.
 *
 * All methods return only published content, ready for rendering
 * (image paths resolved to displayable URLs, rows validated against the
 * domain schemas).
 */
export interface ContentRepository {
  getProfile(): Promise<Profile>;
  getHero(): Promise<HeroContent>;
  getMetrics(): Promise<Metric[]>;
  getPhilosophy(): Promise<Principle[]>;
  getAwards(): Promise<Award[]>;
  getWorkshops(): Promise<Workshop[]>;
  getSkills(): Promise<Skill[]>;
  getExperiences(): Promise<Experience[]>;
  getEducation(): Promise<Education[]>;
  getCertifications(): Promise<Certification[]>;
  getProjectSummaries(): Promise<ProjectSummary[]>;
  getFeaturedProjects(): Promise<ProjectSummary[]>;
  getProjectBySlug(slug: string): Promise<ProjectDetail | null>;
  /** Published slugs, for the sitemap and static params. */
  getProjectSlugs(): Promise<string[]>;
  getGalleryCategories(): Promise<GalleryCategory[]>;
  getGalleryImages(): Promise<GalleryImage[]>;
}
