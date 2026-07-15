"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import type { AdminActionState } from "@/features/admin/action-state";

export type EducationFormDefaults = {
  id?: string;
  institution?: string;
  degree?: string;
  field?: string;
  location?: string | null;
  startDate?: string;
  endDate?: string | null;
  details?: string;
  published?: boolean;
};

type EducationFormProps = {
  action: (
    prev: AdminActionState,
    formData: FormData,
  ) => Promise<AdminActionState>;
  defaults?: EducationFormDefaults;
  submitLabel: string;
};

export function EducationForm({
  action,
  defaults = {},
  submitLabel,
}: EducationFormProps) {
  const [state, formAction, isPending] = useActionState(action, null);

  return (
    <form action={formAction} className="space-y-5">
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
        <Field label="Institution" htmlFor="education-institution" required>
          <Input
            id="education-institution"
            name="institution"
            defaultValue={defaults.institution}
            required
          />
        </Field>
        <Field label="Degree" htmlFor="education-degree" required>
          <Input
            id="education-degree"
            name="degree"
            defaultValue={defaults.degree}
            required
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Field of study" htmlFor="education-field">
          <Input
            id="education-field"
            name="field"
            defaultValue={defaults.field}
          />
        </Field>
        <Field label="Location" htmlFor="education-location">
          <Input
            id="education-location"
            name="location"
            defaultValue={defaults.location ?? ""}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Start date" htmlFor="education-start" required>
          <Input
            id="education-start"
            name="startDate"
            type="date"
            defaultValue={defaults.startDate}
            required
          />
        </Field>
        <Field
          label="End date"
          htmlFor="education-end"
          hint="Leave empty if in progress."
        >
          <Input
            id="education-end"
            name="endDate"
            type="date"
            defaultValue={defaults.endDate ?? ""}
            aria-describedby="education-end-hint"
          />
        </Field>
      </div>

      <Field
        label="Details"
        htmlFor="education-details"
        hint="Honours, thesis, coursework."
      >
        <Textarea
          id="education-details"
          name="details"
          rows={4}
          defaultValue={defaults.details}
          aria-describedby="education-details-hint"
        />
      </Field>

      <label className="flex items-center gap-2.5 text-sm text-ink-secondary">
        <input
          type="checkbox"
          name="published"
          defaultChecked={defaults.published ?? true}
          className="h-4 w-4 accent-(--color-accent)"
        />
        Visible on the public site
      </label>

      <Button type="submit" disabled={isPending} aria-busy={isPending}>
        {isPending ? "Saving…" : submitLabel}
      </Button>
    </form>
  );
}
