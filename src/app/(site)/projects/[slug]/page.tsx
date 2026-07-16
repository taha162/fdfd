import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Markdown } from "@/components/ui/markdown";
import { MediaImage } from "@/components/ui/media-image";
import { Reveal } from "@/components/ui/reveal";
import { content } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import { getI18n } from "@/lib/i18n/server";

export const revalidate = 300;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await content.getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await content.getProjectBySlug(slug);
  if (!project) return {};

  // Social platforms cannot render SVG og:images — omit those so the page
  // inherits the generated PNG card from app/opengraph-image.tsx.
  const cover =
    project.coverImage && !project.coverImage.src.endsWith(".svg")
      ? [{ url: project.coverImage.src }]
      : undefined;

  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.tagline,
      url: `/projects/${project.slug}`,
      type: "article",
      images: cover,
    },
  };
}

/** Long-form sections, rendered only when the field has content. Titles come
 *  from the dictionary; `tk` indexes into `t.project`. */
const CASE_STUDY_SECTIONS = [
  { key: "problem", tk: "problem", index: "01" },
  { key: "solution", tk: "solution", index: "02" },
  { key: "architecture", tk: "architecture", index: "03" },
  { key: "challenges", tk: "challenges", index: "04" },
  { key: "lessonsLearned", tk: "lessons", index: "05" },
] as const;

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const [project, { t }] = await Promise.all([
    content.getProjectBySlug(slug),
    getI18n(),
  ]);
  if (!project) notFound();

  const externalLinks = [
    project.githubUrl ? { label: "GitHub", href: project.githubUrl } : null,
    project.liveUrl
      ? { label: t.project.viewLive, href: project.liveUrl }
      : null,
  ].filter((link): link is { label: string; href: string } => link !== null);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.tagline,
          url: `${siteUrl}/projects/${project.slug}`,
          dateModified: project.updatedAt,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Projects",
              item: `${siteUrl}/projects`,
            },
            { "@type": "ListItem", position: 2, name: project.title },
          ],
        }}
      />

      <header className="border-b border-line">
        <Container className="py-14 sm:py-20">
          <nav aria-label={t.project.breadcrumb}>
            <Link
              href="/projects"
              className="font-mono text-xs tracking-[0.18em] text-ink-muted uppercase transition-colors hover:text-ink"
            >
              <span className="rtl:hidden">←</span>
              <span className="hidden rtl:inline">→</span>{" "}
              {t.project.breadcrumb}
            </Link>
          </nav>
          <h1 className="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-secondary">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
            </ul>
            {externalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm text-accent transition-colors hover:text-accent-bright"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </Container>
      </header>

      {project.coverImage ? (
        <div className="border-b border-line">
          <Container className="py-10">
            <MediaImage
              src={project.coverImage.src}
              alt={project.coverImage.alt}
              width={project.coverImage.width}
              height={project.coverImage.height}
              priority
              sizes="(min-width: 1152px) 1152px, 100vw"
              className="w-full rounded-xl border border-line"
            />
          </Container>
        </div>
      ) : null}

      <Container className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)] lg:gap-16">
        <div className="space-y-12">
          {CASE_STUDY_SECTIONS.map(({ key, index, tk }) => {
            const body = project[key];
            if (!body.trim()) return null;
            return (
              <Reveal key={key}>
                <section aria-labelledby={`section-${key}`}>
                  <p className="technical-label" aria-hidden="true">
                    {index}
                  </p>
                  <h2
                    id={`section-${key}`}
                    className="mt-2 text-xl font-semibold tracking-tight"
                  >
                    {t.project[tk]}
                  </h2>
                  <div className="mt-4">
                    <Markdown>{body}</Markdown>
                  </div>
                </section>
              </Reveal>
            );
          })}

          {project.images.length > 1 ? (
            <section aria-label={t.project.gallery}>
              <p className="technical-label" aria-hidden="true">
                06
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight">
                {t.project.gallery}
              </h2>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                {project.images.map((image) => (
                  <li key={image.src}>
                    <figure>
                      <MediaImage
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="w-full rounded-lg border border-line"
                      />
                      {image.caption ? (
                        <figcaption className="mt-2 text-xs text-ink-muted">
                          {image.caption}
                        </figcaption>
                      ) : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          {project.metrics.length > 0 ? (
            <Card className="p-5">
              <h2 className="technical-label">{t.project.measuredResults}</h2>
              <dl className="mt-4 space-y-4">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex flex-col-reverse gap-0.5"
                  >
                    <dt className="text-sm text-ink-secondary">
                      {metric.label}
                      {metric.hint ? (
                        <span className="mt-0.5 block text-xs text-ink-muted">
                          {metric.hint}
                        </span>
                      ) : null}
                    </dt>
                    <dd className="font-mono text-2xl font-medium text-ink">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          ) : null}

          <Card className="p-5">
            <h2 className="technical-label">{t.project.moduleInfo}</h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">{t.project.lastUpdated}</dt>
                <dd className="font-mono text-xs text-ink-secondary">
                  {project.updatedAt.slice(0, 10)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">{t.project.status}</dt>
                <dd className="text-ink-secondary">{t.project.published}</dd>
              </div>
            </dl>
          </Card>
        </aside>
      </Container>
    </article>
  );
}
