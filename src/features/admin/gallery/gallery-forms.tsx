"use client";

import { useActionState, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { AdminActionState } from "@/features/admin/action-state";

import { createGalleryCategory, uploadGalleryImage } from "./actions";

function StateBanner({ state }: { state: AdminActionState }) {
  if (state?.status === "error") {
    return (
      <p
        role="alert"
        className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
      >
        {state.message}
      </p>
    );
  }
  if (state?.status === "saved") {
    return (
      <p
        role="status"
        className="rounded-md border border-success/40 bg-success/10 px-4 py-3 text-sm text-success"
      >
        Saved.
      </p>
    );
  }
  return null;
}

/** Wraps an action so the form resets after a successful submit. */
function useResettingAction(
  action: (
    prev: AdminActionState,
    formData: FormData,
  ) => Promise<AdminActionState>,
) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    async (prev: AdminActionState, formData: FormData) => {
      const result = await action(prev, formData);
      if (result?.status === "saved") formRef.current?.reset();
      return result;
    },
    null,
  );
  return { formRef, state, formAction, isPending };
}

export function CategoryForm() {
  const { formRef, state, formAction, isPending } = useResettingAction(
    createGalleryCategory,
  );

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <StateBanner state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" htmlFor="category-name" required>
          <Input id="category-name" name="name" required />
        </Field>
        <Field
          label="Slug"
          htmlFor="category-slug"
          required
          hint="e.g. brand-posters"
        >
          <Input
            id="category-slug"
            name="slug"
            required
            aria-describedby="category-slug-hint"
          />
        </Field>
      </div>
      <Field label="Description" htmlFor="category-description">
        <Input id="category-description" name="description" />
      </Field>
      <Button
        type="submit"
        variant="secondary"
        disabled={isPending}
        aria-busy={isPending}
      >
        {isPending ? "Creating…" : "Add category"}
      </Button>
    </form>
  );
}

export function GalleryUploadForm({
  categories,
}: {
  categories: { id: string; name: string }[];
}) {
  const { formRef, state, formAction, isPending } =
    useResettingAction(uploadGalleryImage);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <StateBanner state={state} />

      <Field
        label="Image file"
        htmlFor="gallery-file"
        required
        hint="JPEG, PNG, WebP or AVIF — up to 10 MB."
      >
        <input
          id="gallery-file"
          name="file"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          required
          aria-describedby="gallery-file-hint"
          className="block w-full text-sm text-ink-secondary file:mr-3 file:rounded-md file:border file:border-line file:bg-surface file:px-3 file:py-1.5 file:text-sm file:text-ink hover:file:border-line-strong"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Alt text" htmlFor="gallery-alt" required>
          <Input id="gallery-alt" name="alt" required />
        </Field>
        <Field label="Caption" htmlFor="gallery-caption">
          <Input id="gallery-caption" name="caption" />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Category" htmlFor="gallery-category">
          <select
            id="gallery-category"
            name="categoryId"
            defaultValue=""
            className="h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink transition-colors hover:border-line-strong focus:border-accent focus:outline-none"
          >
            <option value="">Uncategorized</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Date taken" htmlFor="gallery-taken-at">
          <Input id="gallery-taken-at" name="takenAt" type="date" />
        </Field>
      </div>

      <Button
        type="submit"
        variant="secondary"
        disabled={isPending}
        aria-busy={isPending}
      >
        {isPending ? "Uploading…" : "Upload image"}
      </Button>
    </form>
  );
}
