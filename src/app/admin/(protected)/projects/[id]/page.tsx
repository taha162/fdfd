import Link from "next/link";
import { notFound } from "next/navigation";

import { Card } from "@/components/ui/card";
import { MediaImage } from "@/components/ui/media-image";
import { requireAdmin } from "@/features/admin/auth";
import { ConfirmSubmitButton } from "@/features/admin/confirm-submit-button";
import {
  deleteProject,
  deleteProjectImage,
  moveProjectImage,
  updateProject,
} from "@/features/admin/projects/actions";
import { ImageUploadForm } from "@/features/admin/projects/image-upload-form";
import { ProjectForm } from "@/features/admin/projects/project-form";
import { AdminPageHeader } from "@/features/admin/ui";

const BUCKET = "project-images";

type EditProjectPageProps = {
  params: Promise<{ id: string }>;
};

/** Explicit row shape — supabase-js cannot infer types for long selects
 *  without generated database types. */
interface AdminProjectRow {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  status: "draft" | "published";
  featured: boolean;
  technologies: string[];
  github_url: string | null;
  live_url: string | null;
  metrics: unknown[];
  problem: string;
  solution: string;
  architecture: string;
  challenges: string;
  lessons_learned: string;
}

export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { id } = await params;
  const { supabase } = await requireAdmin();

  const { data } = await supabase
    .from("projects")
    .select(
      "id, slug, title, tagline, status, featured, technologies, github_url, live_url, " +
        "metrics, problem, solution, architecture, challenges, lessons_learned",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  const project = data as unknown as AdminProjectRow;

  const { data: images } = await supabase
    .from("project_images")
    .select("id, storage_path, alt, caption, width, height")
    .eq("project_id", id)
    .order("sort_order");

  const publicUrl = (path: string) =>
    supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;

  return (
    <>
      <AdminPageHeader
        title={project.title}
        description="Edit the case study, manage its images, or change its publication status."
        action={
          project.status === "published" ? (
            <Link
              href={`/projects/${project.slug}`}
              className="text-sm text-accent hover:text-accent-bright"
            >
              View live ↗
            </Link>
          ) : undefined
        }
      />

      <ProjectForm
        action={updateProject}
        submitLabel="Save changes"
        defaults={{
          id: project.id,
          title: project.title,
          slug: project.slug,
          tagline: project.tagline,
          status: project.status,
          featured: project.featured,
          technologies: project.technologies,
          githubUrl: project.github_url,
          liveUrl: project.live_url,
          metrics: (project.metrics as unknown[]) ?? [],
          problem: project.problem,
          solution: project.solution,
          architecture: project.architecture,
          challenges: project.challenges,
          lessonsLearned: project.lessons_learned,
        }}
      />

      <section aria-label="Project images" className="mt-12 max-w-3xl">
        <h2 className="mb-4 technical-label">Images</h2>
        <p className="mb-5 text-sm text-ink-muted">
          The first image is the cover. Order controls the case-study gallery.
        </p>

        {images && images.length > 0 ? (
          <Card className="mb-6">
            <ul className="divide-y divide-line">
              {images.map((image, index) => (
                <li key={image.id} className="flex items-center gap-4 p-3">
                  <MediaImage
                    src={publicUrl(image.storage_path)}
                    alt={image.alt}
                    width={96}
                    height={72}
                    className="h-18 w-24 shrink-0 rounded-md border border-line object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-ink">{image.alt}</p>
                    <p className="font-mono text-xs text-ink-muted">
                      {image.width}×{image.height}
                      {index === 0 ? " · cover" : ""}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <form action={moveProjectImage} className="inline">
                      <input type="hidden" name="imageId" value={image.id} />
                      <input
                        type="hidden"
                        name="projectId"
                        value={project.id}
                      />
                      <input type="hidden" name="direction" value="up" />
                      <button
                        type="submit"
                        disabled={index === 0}
                        aria-label="Move image up"
                        className="rounded px-1.5 py-0.5 font-mono text-sm text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                      >
                        ↑
                      </button>
                    </form>
                    <form action={moveProjectImage} className="inline">
                      <input type="hidden" name="imageId" value={image.id} />
                      <input
                        type="hidden"
                        name="projectId"
                        value={project.id}
                      />
                      <input type="hidden" name="direction" value="down" />
                      <button
                        type="submit"
                        disabled={index === images.length - 1}
                        aria-label="Move image down"
                        className="rounded px-1.5 py-0.5 font-mono text-sm text-ink-muted transition-colors hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30"
                      >
                        ↓
                      </button>
                    </form>
                    <form action={deleteProjectImage} className="inline">
                      <input type="hidden" name="imageId" value={image.id} />
                      <ConfirmSubmitButton confirmMessage="Delete this image? The file is removed from storage.">
                        Delete
                      </ConfirmSubmitButton>
                    </form>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <p className="mb-6 text-sm text-ink-muted">
            No images yet — upload the first one.
          </p>
        )}

        <Card className="p-5">
          <ImageUploadForm projectId={project.id} />
        </Card>
      </section>

      <section aria-label="Danger zone" className="mt-12 max-w-3xl">
        <Card className="flex items-center justify-between gap-4 border-danger/30 p-5">
          <div>
            <h2 className="text-sm font-medium text-ink">
              Delete this project
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Removes the case study and all of its images permanently.
            </p>
          </div>
          <form action={deleteProject}>
            <input type="hidden" name="id" value={project.id} />
            <ConfirmSubmitButton
              confirmMessage={`Delete "${project.title}" and all of its images? This cannot be undone.`}
              className="border border-danger/40"
            >
              Delete project
            </ConfirmSubmitButton>
          </form>
        </Card>
      </section>
    </>
  );
}
