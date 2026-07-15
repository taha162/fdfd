import {
  defaultAwards,
  defaultCertifications,
  defaultEducation,
  defaultExperiences,
  defaultGalleryCategories,
  defaultGalleryImages,
  defaultHero,
  defaultMetrics,
  defaultPhilosophy,
  defaultProfile,
  defaultProjects,
  defaultSkills,
  defaultWorkshops,
} from "./content-data";
import type { ContentRepository } from "./repository";
import type { ProjectSummary } from "./types";

function toSummary(project: (typeof defaultProjects)[number]): ProjectSummary {
  const { id, slug, title, tagline, featured, technologies, coverImage } =
    project;
  return { id, slug, title, tagline, featured, technologies, coverImage };
}

/**
 * Repository serving the CV-derived dataset from module scope. Active
 * whenever Supabase env vars are absent — keeping local development and
 * previews fully functional with zero external services.
 */
export class StaticContentRepository implements ContentRepository {
  async getProfile() {
    return defaultProfile;
  }

  async getHero() {
    return defaultHero;
  }

  async getMetrics() {
    return defaultMetrics;
  }

  async getPhilosophy() {
    return defaultPhilosophy;
  }

  async getAwards() {
    return defaultAwards;
  }

  async getWorkshops() {
    return defaultWorkshops;
  }

  async getSkills() {
    return [...defaultSkills];
  }

  async getExperiences() {
    return [...defaultExperiences];
  }

  async getEducation() {
    return [...defaultEducation];
  }

  async getCertifications() {
    return [...defaultCertifications];
  }

  async getProjectSummaries() {
    return defaultProjects.map(toSummary);
  }

  async getFeaturedProjects() {
    return defaultProjects.filter((p) => p.featured).map(toSummary);
  }

  async getProjectBySlug(slug: string) {
    return defaultProjects.find((p) => p.slug === slug) ?? null;
  }

  async getProjectSlugs() {
    return defaultProjects.map((p) => p.slug);
  }

  async getGalleryCategories() {
    return [...defaultGalleryCategories];
  }

  async getGalleryImages() {
    return [...defaultGalleryImages];
  }
}
