import "server-only";

import { getLocale } from "@/lib/i18n/server";

import * as ar from "./content-data.ar";
import * as en from "./content-data";

/** The English demo dataset — also the source of locale-independent data
 *  (slugs, ids, image dimensions). */
export const englishDataset = {
  profile: en.defaultProfile,
  hero: en.defaultHero,
  metrics: en.defaultMetrics,
  philosophy: en.defaultPhilosophy,
  awards: en.defaultAwards,
  workshops: en.defaultWorkshops,
  skills: en.defaultSkills,
  experiences: en.defaultExperiences,
  education: en.defaultEducation,
  certifications: en.defaultCertifications,
  projects: en.defaultProjects,
  galleryCategories: en.defaultGalleryCategories,
  galleryImages: en.defaultGalleryImages,
};

const arabicDataset: typeof englishDataset = {
  profile: ar.arProfile,
  hero: ar.arHero,
  metrics: ar.arMetrics,
  philosophy: ar.arPhilosophy,
  awards: ar.arAwards,
  workshops: ar.arWorkshops,
  skills: ar.arSkills,
  experiences: ar.arExperiences,
  education: ar.arEducation,
  certifications: ar.arCertifications,
  projects: ar.arProjects,
  galleryCategories: ar.arGalleryCategories,
  galleryImages: ar.arGalleryImages,
};

/**
 * Returns the demo dataset for the current request locale. Reads the locale
 * cookie, so callers become per-request — do NOT use this for locale
 * independent lookups like project slugs (use englishDataset directly there,
 * so `generateStaticParams` never touches the cookie store).
 */
export async function getDataset() {
  const locale = await getLocale();
  return locale === "ar" ? arabicDataset : englishDataset;
}
