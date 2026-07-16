import { englishDataset, getDataset } from "./datasets";
import type { ContentRepository } from "./repository";
import type { ProjectDetail, ProjectSummary } from "./types";

function toSummary(project: ProjectDetail): ProjectSummary {
  const { id, slug, title, tagline, featured, technologies, coverImage } =
    project;
  return { id, slug, title, tagline, featured, technologies, coverImage };
}

/**
 * Repository serving the CV-derived dataset from module scope, localized to
 * the request's locale (English or Arabic). Active whenever Supabase env vars
 * are absent — keeping local development and previews fully functional with
 * zero external services.
 *
 * Slug/id listings read the English dataset directly so they never touch the
 * locale cookie (keeps `generateStaticParams` build-safe); the values are
 * identical across locales.
 */
export class StaticContentRepository implements ContentRepository {
  async getProfile() {
    return (await getDataset()).profile;
  }

  async getHero() {
    return (await getDataset()).hero;
  }

  async getMetrics() {
    return (await getDataset()).metrics;
  }

  async getPhilosophy() {
    return (await getDataset()).philosophy;
  }

  async getAwards() {
    return (await getDataset()).awards;
  }

  async getWorkshops() {
    return (await getDataset()).workshops;
  }

  async getSkills() {
    return [...(await getDataset()).skills];
  }

  async getExperiences() {
    return [...(await getDataset()).experiences];
  }

  async getEducation() {
    return [...(await getDataset()).education];
  }

  async getCertifications() {
    return [...(await getDataset()).certifications];
  }

  async getProjectSummaries() {
    return (await getDataset()).projects.map(toSummary);
  }

  async getFeaturedProjects() {
    return (await getDataset()).projects
      .filter((p) => p.featured)
      .map(toSummary);
  }

  async getProjectBySlug(slug: string) {
    return (await getDataset()).projects.find((p) => p.slug === slug) ?? null;
  }

  async getProjectSlugs() {
    // Locale-independent — read English directly so the cookie store is never
    // touched during static param generation.
    return englishDataset.projects.map((p) => p.slug);
  }

  async getGalleryCategories() {
    return [...(await getDataset()).galleryCategories];
  }

  async getGalleryImages() {
    return [...(await getDataset()).galleryImages];
  }
}
