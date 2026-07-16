"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { MediaImage } from "@/components/ui/media-image";
import type { GalleryCategory, GalleryImage } from "@/lib/content";
import { useI18n } from "@/lib/i18n/provider";
import { cn } from "@/lib/utils";

type GalleryExplorerProps = {
  categories: GalleryCategory[];
  images: GalleryImage[];
};

function FilterButton({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors duration-200",
        active
          ? "border-accent/50 bg-accent/10 text-accent"
          : "border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink",
      )}
    >
      {label}
      <span className="font-mono text-xs opacity-70">{count}</span>
    </button>
  );
}

/**
 * Client island for the gallery: category filtering plus a fullscreen
 * lightbox built on the native <dialog> element (focus trapping and Escape
 * handling come from the platform, not a library).
 */
export function GalleryExplorer({ categories, images }: GalleryExplorerProps) {
  const { t } = useI18n();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleImages = useMemo(
    () =>
      activeCategory === null
        ? images
        : images.filter((image) => image.categorySlug === activeCategory),
    [images, activeCategory],
  );

  const countFor = useCallback(
    (slug: string | null) =>
      slug === null
        ? images.length
        : images.filter((image) => image.categorySlug === slug).length,
    [images],
  );

  // Keep the native dialog in sync with React state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxIndex !== null && !dialog.open) dialog.showModal();
    if (lightboxIndex === null && dialog.open) dialog.close();
  }, [lightboxIndex]);

  const step = useCallback(
    (direction: 1 | -1) => {
      setLightboxIndex((current) => {
        if (current === null || visibleImages.length === 0) return current;
        return (
          (current + direction + visibleImages.length) % visibleImages.length
        );
      });
    },
    [visibleImages.length],
  );

  const activeImage =
    lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  return (
    <div>
      <div
        role="group"
        aria-label={t.sections.galleryTitle}
        className="flex flex-wrap gap-2"
      >
        <FilterButton
          label={t.gallery.all}
          count={countFor(null)}
          active={activeCategory === null}
          onClick={() => setActiveCategory(null)}
        />
        {categories.map((category) => (
          <FilterButton
            key={category.id}
            label={category.name}
            count={countFor(category.slug)}
            active={activeCategory === category.slug}
            onClick={() => setActiveCategory(category.slug)}
          />
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {visibleImages.length} {t.gallery.imagesShown}
      </p>

      {visibleImages.length > 0 ? (
        <ul
          // Re-keying on the active filter remounts the tiles, replaying the
          // staggered entrance — filtering reads as the archive re-shelving.
          key={activeCategory ?? "all"}
          className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4 [&>li]:break-inside-avoid"
        >
          {visibleImages.map((image, index) => (
            <li
              key={image.id + String(index)}
              className="animate-fade-in"
              style={{ animationDelay: `${Math.min(index * 45, 270)}ms` }}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group block w-full overflow-hidden rounded-lg border border-line transition-colors duration-200 hover:border-line-strong"
              >
                <MediaImage
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="w-full transition-transform duration-500 ease-precise group-hover:scale-[1.02] motion-reduce:transform-none"
                />
                <span className="sr-only">Open image: {image.alt}</span>
              </button>
              {image.caption ? (
                <p className="mt-1.5 text-xs text-ink-muted">{image.caption}</p>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-8 text-ink-secondary">{t.gallery.emptyCategory}</p>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setLightboxIndex(null)}
        onClick={(event) => {
          // Click on the backdrop (the dialog element itself) closes.
          if (event.target === dialogRef.current) setLightboxIndex(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        aria-label={activeImage ? activeImage.alt : "Image viewer"}
        className="m-auto max-h-[92dvh] w-auto max-w-[94vw] bg-transparent p-0 backdrop:bg-transparent"
      >
        {activeImage ? (
          <figure className="flex flex-col items-center gap-3">
            <MediaImage
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              sizes="94vw"
              className="max-h-[80dvh] w-auto rounded-lg border border-line"
            />
            <figcaption className="flex w-full items-center justify-between gap-4 rounded-md border border-line bg-surface px-4 py-2.5">
              <span className="min-w-0 truncate text-sm text-ink-secondary">
                {activeImage.caption ?? activeImage.alt}
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="rounded-md px-2.5 py-1.5 font-mono text-sm text-ink-secondary transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <span aria-hidden="true">←</span>
                  <span className="sr-only">Previous image</span>
                </button>
                <span className="font-mono text-xs text-ink-muted">
                  {(lightboxIndex ?? 0) + 1} / {visibleImages.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="rounded-md px-2.5 py-1.5 font-mono text-sm text-ink-secondary transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <span aria-hidden="true">→</span>
                  <span className="sr-only">Next image</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  className="ml-1 rounded-md px-2.5 py-1.5 font-mono text-sm text-ink-secondary transition-colors hover:bg-surface-2 hover:text-ink"
                >
                  <span aria-hidden="true">✕</span>
                  <span className="sr-only">Close viewer</span>
                </button>
              </span>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </div>
  );
}
