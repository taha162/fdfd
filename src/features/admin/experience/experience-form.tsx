"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import type { AdminActionState } from "@/features/admin/action-state";

export type ExperienceFormDefaults = {
  id?: string;
  kind?: string;
  role?: string;
  organization?: string;
  location?: string | null;
  startDate?: string;
  endDate?: string | null;
  summary?: string;
  highlights?: string[];
  technologies?: string[];
  published?: boolean;
};

type ExperienceFormProps = {
  action: (
    prev: AdminActionState,
    formData: FormData,
  ) => Promise<AdminActionState>;
  defaults?: ExperienceFormDefaults;
  submitLabel: string;
};

export function ExperienceForm({
  action,
  defaults = {},
  submitLabel,
}: ExperienceFormProps) {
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

      <div className="grid gap-5 sm:grid-cols-3">
        <Field label="Type" htmlFor="experience-kind">
          <select
            id="experience-kind"
            name="kind"
            defaultValue={defaults.kind ?? "work"}
            className="h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink transition-colors hover:border-line-strong focus:border-accent focus:outline-none"
          >
            <option value="work">Work</option>
            <option value="internship">Internship</option>
            <option value="volunteer">Volunteer</option>
          </select>
        </Field>
        <Field
          label="Role"
          htmlFor="experience-role"
          required
          className="sm:col-span-2"
        >
          <Input
            id="experience-role"
            name="role"
            defaultValue={defaults.role}
            required
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Organization" htmlFor="experience-organization" required>
          <Input
            id="experience-organization"
            name="organization"
            defaultValue={defaults.organization}
            required
          />
        </Field>
        <Field label="Location" htmlFor="experience-location">
          <Input
            id="experience-location"
            name="location"
            defaultValue={defaults.location ?? ""}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Start date" htmlFor="experience-start" required>
          <Input
            id="experience-start"
            name="startDate"
            type="date"
            defaultValue={defaults.startDate}
            required
          />
        </Field>
        <Field
          label="End date"
          htmlFor="experience-end"
          hint="Leave empty for current positions."
        >
          <Input
            id="experience-end"
            name="endDate"
            type="date"
            defaultValue={defaults.endDate ?? ""}
            aria-describedby="experience-end-hint"
          />
        </Field>
      </div>

      <Field label="Summary" htmlFor="experience-summary">
        <Textarea
          id="experience-summary"
          name="summary"
          rows={3}
          defaultValue={defaults.summary}
        />
      </Field>

      <Field
        label="Highlights"
        htmlFor="experience-highlights"
        hint="One per line."
      >
        <Textarea
          id="experience-highlights"
          name="highlights"
          rows={4}
          defaultValue={defaults.highlights?.join("\n")}
          aria-describedby="experience-highlights-hint"
        />
      </Field>

      <Field
        label="Tools & technologies"
        htmlFor="experience-technologies"
        hint="Comma-separated."
      >
        <Input
          id="experience-technologies"
          name="technologies"
          defaultValue={defaults.technologies?.join(", ")}
          aria-describedby="experience-technologies-hint"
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
