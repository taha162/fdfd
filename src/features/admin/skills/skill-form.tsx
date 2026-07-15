"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { AdminActionState } from "@/features/admin/action-state";

export type SkillFormDefaults = {
  id?: string;
  category?: string;
  name?: string;
  level?: number | null;
  published?: boolean;
};

type SkillFormProps = {
  action: (
    prev: AdminActionState,
    formData: FormData,
  ) => Promise<AdminActionState>;
  defaults?: SkillFormDefaults;
  submitLabel: string;
};

export function SkillForm({
  action,
  defaults = {},
  submitLabel,
}: SkillFormProps) {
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
        <Field
          label="Category"
          htmlFor="skill-category"
          required
          hint="Groups the About-page matrix, e.g. Design, Programming."
        >
          <Input
            id="skill-category"
            name="category"
            defaultValue={defaults.category}
            required
            aria-describedby="skill-category-hint"
          />
        </Field>
        <Field label="Name" htmlFor="skill-name" required>
          <Input
            id="skill-name"
            name="name"
            defaultValue={defaults.name}
            required
          />
        </Field>
      </div>

      <Field
        label="Level"
        htmlFor="skill-level"
        hint="Optional 0–100; leave empty to show without a rating."
      >
        <Input
          id="skill-level"
          name="level"
          type="number"
          min={0}
          max={100}
          defaultValue={defaults.level ?? ""}
          aria-describedby="skill-level-hint"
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
