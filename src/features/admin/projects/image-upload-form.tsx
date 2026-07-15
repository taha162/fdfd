"use client";

import { useActionState, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { uploadProjectImage, type ProjectActionState } from "./actions";

export function ImageUploadForm({ projectId }: { projectId: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useActionState(
    async (prev: ProjectActionState, formData: FormData) => {
      const result = await uploadProjectImage(prev, formData);
      if (result?.status === "saved") formRef.current?.reset();
      return result;
    },
    null,
  );

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      {state?.status === "error" ? (
        <p
          role="alert"
          className="rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {state.message}
        </p>
      ) : null}

      <input type="hidden" name="projectId" value={projectId} />

      <Field
        label="Image file"
        htmlFor="image-file"
        required
        hint="JPEG, PNG, WebP or AVIF — up to 10 MB."
      >
        <input
          id="image-file"
          name="file"
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          required
          aria-describedby="image-file-hint"
          className="block w-full text-sm text-ink-secondary file:mr-3 file:rounded-md file:border file:border-line file:bg-surface file:px-3 file:py-1.5 file:text-sm file:text-ink hover:file:border-line-strong"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Alt text"
          htmlFor="image-alt"
          required
          hint="Describe the image for screen readers."
        >
          <Input
            id="image-alt"
            name="alt"
            required
            aria-describedby="image-alt-hint"
          />
        </Field>
        <Field label="Caption" htmlFor="image-caption">
          <Input id="image-caption" name="caption" />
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
