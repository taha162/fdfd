"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { AdminActionState } from "@/features/admin/action-state";

export type CertificationFormDefaults = {
  id?: string;
  title?: string;
  issuer?: string;
  issueDate?: string | null;
  expiryDate?: string | null;
  credentialId?: string | null;
  credentialUrl?: string | null;
  published?: boolean;
};

type CertificationFormProps = {
  action: (
    prev: AdminActionState,
    formData: FormData,
  ) => Promise<AdminActionState>;
  defaults?: CertificationFormDefaults;
  submitLabel: string;
};

export function CertificationForm({
  action,
  defaults = {},
  submitLabel,
}: CertificationFormProps) {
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
        <Field label="Title" htmlFor="certification-title" required>
          <Input
            id="certification-title"
            name="title"
            defaultValue={defaults.title}
            required
          />
        </Field>
        <Field label="Issuer" htmlFor="certification-issuer" required>
          <Input
            id="certification-issuer"
            name="issuer"
            defaultValue={defaults.issuer}
            required
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Issue date"
          htmlFor="certification-issue"
          hint="Optional."
        >
          <Input
            id="certification-issue"
            name="issueDate"
            type="date"
            defaultValue={defaults.issueDate ?? ""}
            aria-describedby="certification-issue-hint"
          />
        </Field>
        <Field
          label="Expiry date"
          htmlFor="certification-expiry"
          hint="Optional."
        >
          <Input
            id="certification-expiry"
            name="expiryDate"
            type="date"
            defaultValue={defaults.expiryDate ?? ""}
            aria-describedby="certification-expiry-hint"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Credential ID" htmlFor="certification-credential-id">
          <Input
            id="certification-credential-id"
            name="credentialId"
            defaultValue={defaults.credentialId ?? ""}
          />
        </Field>
        <Field label="Credential URL" htmlFor="certification-credential-url">
          <Input
            id="certification-credential-url"
            name="credentialUrl"
            type="url"
            placeholder="https://…"
            defaultValue={defaults.credentialUrl ?? ""}
          />
        </Field>
      </div>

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
