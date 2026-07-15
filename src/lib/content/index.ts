import "server-only";

import { cache } from "react";

import { isSupabaseConfigured } from "@/lib/env";

import type { ContentRepository } from "./repository";
import { StaticContentRepository } from "./static-repository";
import { SupabaseContentRepository } from "./supabase-repository";

let repository: ContentRepository | null = null;

function getContentRepository(): ContentRepository {
  repository ??= isSupabaseConfigured
    ? new SupabaseContentRepository()
    : new StaticContentRepository();
  return repository;
}

/**
 * Public content API for Server Components.
 *
 * Each accessor is wrapped in React `cache()` so a layout and its page can
 * request the same data within one render without duplicate queries.
 */
export const content = {
  getProfile: cache(() => getContentRepository().getProfile()),
  getHero: cache(() => getContentRepository().getHero()),
  getMetrics: cache(() => getContentRepository().getMetrics()),
  getPhilosophy: cache(() => getContentRepository().getPhilosophy()),
  getAwards: cache(() => getContentRepository().getAwards()),
  getWorkshops: cache(() => getContentRepository().getWorkshops()),
  getSkills: cache(() => getContentRepository().getSkills()),
  getExperiences: cache(() => getContentRepository().getExperiences()),
  getEducation: cache(() => getContentRepository().getEducation()),
  getCertifications: cache(() => getContentRepository().getCertifications()),
  getProjectSummaries: cache(() =>
    getContentRepository().getProjectSummaries(),
  ),
  getFeaturedProjects: cache(() =>
    getContentRepository().getFeaturedProjects(),
  ),
  getProjectBySlug: cache((slug: string) =>
    getContentRepository().getProjectBySlug(slug),
  ),
  getProjectSlugs: cache(() => getContentRepository().getProjectSlugs()),
  getGalleryCategories: cache(() =>
    getContentRepository().getGalleryCategories(),
  ),
  getGalleryImages: cache(() => getContentRepository().getGalleryImages()),
};

export * from "./types";
