"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { MarkdownEditor } from "@/features/admin/markdown-editor";

import type { ProjectActionState } from "./actions";

export type ProjectFormDefaults = {
  id?: string;
  title?: string;
  slug?: string;
  tagline?: string;
  status?: "draft" | "published";
  featured?: boolean;
  technologies?: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  metrics?: unknown[];
  problem?: string;
  solution?: string;
  architecture?: string;
  challenges?: string;
  lessonsLearned?: string;
};

type ProjectFormProps = {
  action: (
    prev: ProjectActionState,
    formData: FormData,
  ) => Promise<ProjectActionState>;
  defaults?: ProjectFormDefaults;
  submitLabel: string;
};

const LONG_FORM_FIELDS = [
  { name: "problem", label: "Problem" },
  { name: "solution", label: "Solution" },
  { name: "architecture", label: "Architecture" },
  { name: "challenges", label: "Challenges" },
  { name: "lessonsLearned", label: "Lessons learned" },
] as const;

export function ProjectForm({
  action,
  defaults = {},
  submitLabel,
}: ProjectFormProps) {
  const [state, formAction, isPending] = useActionState(action, null);

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      {defaults.id ? (
        <input type="hidden" name="id" value={defaults.id} />
      ) : null}

      {state?.status === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {state.message}
        </p>
      ) : null}
      {state?.status === "saved" ? (
        <p
          role="status"
          className="rounded-md border border-success/40 bg-success/10 px-4 py-3 text-sm text-success"
        >
          Saved.
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Title" htmlFor="project-title" required>
          <Input
            id="project-title"
            name="title"
            defaultValue={defaults.title}
            required
          />
        </Field>
        <Field
          label="Slug"
          htmlFor="project-slug"
          required
          hint="Lowercase words separated by hyphens — becomes /projects/<slug>."
        >
          <Input
            id="project-slug"
            name="slug"
            defaultValue={defaults.slug}
            required
            aria-describedby="project-slug-hint"
          />
        </Field>
      </div>

      <Field
        label="Tagline"
        htmlFor="project-tagline"
        hint="One sentence shown on cards and in search results."
      >
        <Input
          id="project-tagline"
          name="tagline"
          defaultValue={defaults.tagline}
          aria-describedby="project-tagline-hint"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Status" htmlFor="project-status">
          <select
            id="project-status"
            name="status"
            defaultValue={defaults.status ?? "draft"}
            className="h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink transition-colors hover:border-line-strong focus:border-accent focus:outline-none"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </Field>
        <div className="flex items-end pb-2.5 sm:col-span-2">
          <label className="flex items-center gap-2.5 text-sm text-ink-secondary">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={defaults.featured}
              className="h-4 w-4 accent-(--color-accent)"
            />
            Featured on the home page
          </label>
        </div>
      </div>

      <Field
        label="Technologies"
        htmlFor="project-technologies"
        hint="Comma-separated, e.g. Adobe XD, UI/UX."
      >
        <Input
          id="project-technologies"
          name="technologies"
          defaultValue={defaults.technologies?.join(", ")}
          aria-describedby="project-technologies-hint"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="GitHub URL" htmlFor="project-github">
          <Input
            id="project-github"
            name="githubUrl"
            type="url"
            defaultValue={defaults.githubUrl ?? ""}
            placeholder="https://github.com/…"
          />
        </Field>
        <Field label="Live demo URL" htmlFor="project-live">
          <Input
            id="project-live"
            name="liveUrl"
            type="url"
            defaultValue={defaults.liveUrl ?? ""}
            placeholder="https://…"
          />
        </Field>
      </div>

      {LONG_FORM_FIELDS.map((field) => (
        <Field
          key={field.name}
          label={field.label}
          htmlFor={`project-${field.name}`}
        >
          <MarkdownEditor
            id={`project-${field.name}`}
            name={field.name}
            defaultValue={(defaults[field.name] as string | undefined) ?? ""}
          />
        </Field>
      ))}

      <Field
        label="Metrics (JSON)"
        htmlFor="project-metrics"
        hint='Measured results, e.g. [{ "label": "Issues shipped", "value": "4", "hint": "2023–2024" }]. Leave empty for none.'
      >
        <textarea
          id="project-metrics"
          name="metrics"
          rows={4}
          defaultValue={
            defaults.metrics && defaults.metrics.length > 0
              ? JSON.stringify(defaults.metrics, null, 2)
              : ""
          }
          aria-describedby="project-metrics-hint"
          className="w-full resize-y rounded-md border border-line bg-surface p-3 font-mono text-xs text-ink transition-colors hover:border-line-strong focus:border-accent focus:outline-none"
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        disabled={isPending}
        aria-busy={isPending}
      >
        {isPending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
