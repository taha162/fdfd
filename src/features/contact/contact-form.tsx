"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import { useI18n } from "@/lib/i18n/provider";

import { submitContactMessage } from "./actions";
import {
  contactFormSchema,
  type ContactFormInput,
  type ContactResult,
} from "./schema";

function describedBy(id: string, hasError: boolean): string | undefined {
  return hasError ? `${id}-error` : undefined;
}

// Captured at module load (≈ page load); the server rejects submissions
// arriving less than two seconds later as automated.
const formLoadedAt = Date.now();

export function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const { t } = useI18n();
  const [result, setResult] = useState<ContactResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = handleSubmit((values, event) => {
    // Honeypot is uncontrolled — read it from the submitted form directly.
    const form = event?.target instanceof HTMLFormElement ? event.target : null;
    const company = form ? String(new FormData(form).get("company") ?? "") : "";

    startTransition(async () => {
      const response = await submitContactMessage({
        ...values,
        company,
        startedAt: formLoadedAt,
      });
      setResult(response);
      if (response.status === "success") reset();
    });
  });

  if (result?.status === "success") {
    return (
      <Card className="p-8 text-center" role="status">
        <span
          aria-hidden="true"
          className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M5 12.5l4.5 4.5L19 7"
              pathLength={1}
              className="check-draw"
            />
          </svg>
        </span>
        <h3 className="mt-5 text-lg font-semibold">{t.contact.received}</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-secondary">
          {t.contact.receivedBody}
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setResult(null)}
        >
          {t.actions.sendAnother}
        </Button>
      </Card>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      {result?.status === "error" ? (
        <div
          role="alert"
          className="mb-5 rounded-md border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {result.message}
        </div>
      ) : null}
      {result?.status === "unconfigured" ? (
        <div
          role="alert"
          className="mb-5 rounded-md border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-warning"
        >
          The contact form is not connected yet. Email me directly at{" "}
          <a
            href={`mailto:${fallbackEmail}`}
            className="underline underline-offset-2"
          >
            {fallbackEmail}
          </a>
          .
        </div>
      ) : null}

      {/* Honeypot — hidden from humans, tempting to bots. */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="contact-company">Company</label>
        <input
          id="contact-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={t.contact.name}
          htmlFor="contact-name"
          required
          error={errors.name?.message}
        >
          <Input
            id="contact-name"
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("contact-name", Boolean(errors.name))}
            {...register("name")}
          />
        </Field>
        <Field
          label={t.contact.email}
          htmlFor="contact-email"
          required
          error={errors.email?.message}
        >
          <Input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy(
              "contact-email",
              Boolean(errors.email),
            )}
            {...register("email")}
          />
        </Field>
      </div>

      <Field
        label={t.contact.subject}
        htmlFor="contact-subject"
        required
        error={errors.subject?.message}
        className="mt-5"
      >
        <Input
          id="contact-subject"
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={describedBy(
            "contact-subject",
            Boolean(errors.subject),
          )}
          {...register("subject")}
        />
      </Field>

      <Field
        label={t.contact.message}
        htmlFor="contact-message"
        required
        error={errors.message?.message}
        className="mt-5"
      >
        <Textarea
          id="contact-message"
          rows={6}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy(
            "contact-message",
            Boolean(errors.message),
          )}
          {...register("message")}
        />
      </Field>

      <Button
        type="submit"
        size="lg"
        className="mt-7"
        disabled={isPending}
        aria-busy={isPending}
      >
        {isPending ? t.actions.sending : t.actions.sendMessage}
      </Button>
    </form>
  );
}
