import type { ContentRepository } from "./repository";
import {
  placeholderCertifications,
  placeholderEducation,
  placeholderExperiences,
  placeholderGalleryCategories,
  placeholderGalleryImages,
  placeholderHero,
  placeholderMetrics,
  placeholderPhilosophy,
  placeholderProfile,
  placeholderProjects,
  placeholderSkills,
} from "./placeholders";
import type { ProjectSummary } from "./types";

function toSummary(
  project: (typeof placeholderProjects)[number],
): ProjectSummary {
  const { id, slug, title, tagline, featured, technologies, coverImage } =
    project;
  return { id, slug, title, tagline, featured, technologies, coverImage };
}

/**
 * Demo-mode repository serving the placeholder dataset. Active whenever
 * Supabase env vars are absent; see `getContentRepository()`.
 */
export class StaticContentRepository implements ContentRepository {
  async getProfile() {
    return placeholderProfile;
  }

  async getHero() {
    return placeholderHero;
  }

  async getMetrics() {
    return placeholderMetrics;
  }

  async getPhilosophy() {
    return placeholderPhilosophy;
  }

  async getSkills() {
    return [...placeholderSkills];
  }

  async getExperiences() {
    return [...placeholderExperiences];
  }

  async getEducation() {
    return [...placeholderEducation];
  }

  async getCertifications() {
    return [...placeholderCertifications];
  }

  async getProjectSummaries() {
    return placeholderProjects.map(toSummary);
  }

  async getFeaturedProjects() {
    return placeholderProjects.filter((p) => p.featured).map(toSummary);
  }

  async getProjectBySlug(slug: string) {
    return placeholderProjects.find((p) => p.slug === slug) ?? null;
  }

  async getProjectSlugs() {
    return placeholderProjects.map((p) => p.slug);
  }

  async getGalleryCategories() {
    return [...placeholderGalleryCategories];
  }

  async getGalleryImages() {
    return [...placeholderGalleryImages];
  }
}
