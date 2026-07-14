import type { Metadata } from "next";

type PageMetadataInput = {
  title: string;
  description: string;
  /** Route path beginning with "/" — becomes the canonical URL. */
  path: string;
};

/**
 * Uniform per-page metadata: every indexable page gets a title, description
 * and canonical URL (resolved against `metadataBase` from the root layout).
 */
export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website" },
  };
}
