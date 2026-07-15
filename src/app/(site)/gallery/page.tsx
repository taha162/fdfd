import { Section, SectionHeader } from "@/components/ui/section";
import { content } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { GalleryExplorer } from "@/features/gallery/gallery-explorer";

export const revalidate = 300;

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Visual archive — editorial spreads, brand work, interfaces and photography.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const [categories, images] = await Promise.all([
    content.getGalleryCategories(),
    content.getGalleryImages(),
  ]);

  return (
    <Section aria-label="Gallery">
      <SectionHeader
        index="01 / Visual archive"
        title="Gallery"
        lede="Selected work across editorial design, brand visuals, interfaces and photography."
      />
      <GalleryExplorer categories={categories} images={images} />
    </Section>
  );
}
