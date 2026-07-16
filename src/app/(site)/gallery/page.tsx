import type { Metadata } from "next";

import { Section, SectionHeader } from "@/components/ui/section";
import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { createPageMetadata } from "@/lib/seo";
import { GalleryExplorer } from "@/features/gallery/gallery-explorer";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return createPageMetadata({
    title: t.sections.galleryTitle,
    description: t.meta.galleryDesc,
    path: "/gallery",
  });
}

export default async function GalleryPage() {
  const [categories, images, { t }] = await Promise.all([
    content.getGalleryCategories(),
    content.getGalleryImages(),
    getI18n(),
  ]);

  return (
    <Section aria-label={t.sections.galleryTitle}>
      <SectionHeader
        index={t.sections.galleryIndex}
        title={t.sections.galleryTitle}
        lede={t.sections.galleryLede}
      />
      <GalleryExplorer categories={categories} images={images} />
    </Section>
  );
}
