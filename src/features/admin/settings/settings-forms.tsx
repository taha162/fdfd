"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, Textarea } from "@/components/ui/input";
import type { AdminActionState } from "@/features/admin/action-state";
import { MarkdownEditor } from "@/features/admin/markdown-editor";
import type { HeroContent, Profile } from "@/lib/content";

import { saveHero, saveJsonSetting, saveProfile } from "./actions";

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
        Saved — the site updates immediately.
      </p>
    );
  }
  return null;
}

function SubmitButton({ isPending }: { isPending: boolean }) {
  return (
    <Button type="submit" disabled={isPending} aria-busy={isPending}>
      {isPending ? "Saving…" : "Save"}
    </Button>
  );
}

export function ProfileSettingsForm({ profile }: { profile: Profile }) {
  const [state, formAction, isPending] = useActionState(saveProfile, null);

  return (
    <form action={formAction} className="space-y-5">
      <StateBanner state={state} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="profile-fullName" required>
          <Input
            id="profile-fullName"
            name="fullName"
            defaultValue={profile.fullName}
            required
          />
        </Field>
        <Field label="Headline" htmlFor="profile-headline" required>
          <Input
            id="profile-headline"
            name="headline"
            defaultValue={profile.headline}
            required
          />
        </Field>
      </div>

      <Field
        label="Short bio"
        htmlFor="profile-shortBio"
        hint="Used in metadata and page intros."
      >
        <Textarea
          id="profile-shortBio"
          name="shortBio"
          rows={3}
          defaultValue={profile.shortBio}
          aria-describedby="profile-shortBio-hint"
        />
      </Field>

      <Field label="Long bio" htmlFor="profile-longBio">
        <MarkdownEditor
          id="profile-longBio"
          name="longBio"
          defaultValue={profile.longBio}
        />
      </Field>

      <Field label="Mission statement" htmlFor="profile-mission">
        <Input
          id="profile-mission"
          name="missionStatement"
          defaultValue={profile.missionStatement}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Location" htmlFor="profile-location">
          <Input
            id="profile-location"
            name="location"
            defaultValue={profile.location}
          />
        </Field>
        <Field label="Availability" htmlFor="profile-availability">
          <Input
            id="profile-availability"
            name="availability"
            defaultValue={profile.availability}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Public email" htmlFor="profile-email" required>
          <Input
            id="profile-email"
            name="email"
            type="email"
            defaultValue={profile.email}
            required
          />
        </Field>
        <Field
          label="Phone"
          htmlFor="profile-phone"
          hint="Leave empty to hide."
        >
          <Input
            id="profile-phone"
            name="phone"
            defaultValue={profile.phone ?? ""}
            aria-describedby="profile-phone-hint"
          />
        </Field>
      </div>

      <Field
        label="Languages"
        htmlFor="profile-languages"
        hint='One per line: "Language = Level" (e.g. Arabic = Native).'
      >
        <Textarea
          id="profile-languages"
          name="languages"
          rows={5}
          defaultValue={profile.languages
            .map((language) => `${language.name} = ${language.level}`)
            .join("\n")}
          aria-describedby="profile-languages-hint"
        />
      </Field>

      <Field
        label="Current focus areas"
        htmlFor="profile-focusAreas"
        hint="One per line."
      >
        <Textarea
          id="profile-focusAreas"
          name="focusAreas"
          rows={4}
          defaultValue={profile.focusAreas.join("\n")}
          aria-describedby="profile-focusAreas-hint"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="GitHub URL" htmlFor="profile-github">
          <Input
            id="profile-github"
            name="github"
            defaultValue={profile.socials.github ?? ""}
          />
        </Field>
        <Field label="LinkedIn URL" htmlFor="profile-linkedin">
          <Input
            id="profile-linkedin"
            name="linkedin"
            defaultValue={profile.socials.linkedin ?? ""}
          />
        </Field>
        <Field label="X URL" htmlFor="profile-x">
          <Input
            id="profile-x"
            name="x"
            defaultValue={profile.socials.x ?? ""}
          />
        </Field>
        <Field label="YouTube URL" htmlFor="profile-youtube">
          <Input
            id="profile-youtube"
            name="youtube"
            defaultValue={profile.socials.youtube ?? ""}
          />
        </Field>
      </div>

      <Field
        label="Résumé URL"
        htmlFor="profile-resumeUrl"
        hint="Optional link to a downloadable CV."
      >
        <Input
          id="profile-resumeUrl"
          name="resumeUrl"
          defaultValue={profile.resumeUrl ?? ""}
          aria-describedby="profile-resumeUrl-hint"
        />
      </Field>

      <SubmitButton isPending={isPending} />
    </form>
  );
}

export function HeroSettingsForm({ hero }: { hero: HeroContent }) {
  const [state, formAction, isPending] = useActionState(saveHero, null);

  return (
    <form action={formAction} className="space-y-5">
      <StateBanner state={state} />

      <Field
        label="Eyebrow"
        htmlFor="hero-eyebrow"
        hint="Small mono label above the name."
      >
        <Input
          id="hero-eyebrow"
          name="eyebrow"
          defaultValue={hero.eyebrow}
          aria-describedby="hero-eyebrow-hint"
        />
      </Field>

      <Field
        label="Specialties"
        htmlFor="hero-specialties"
        hint="One per line, up to six."
      >
        <Textarea
          id="hero-specialties"
          name="specialties"
          rows={5}
          defaultValue={hero.specialties.join("\n")}
          aria-describedby="hero-specialties-hint"
        />
      </Field>

      <SubmitButton isPending={isPending} />
    </form>
  );
}

export function JsonSettingForm({
  settingKey,
  label,
  hint,
  defaultValue,
}: {
  settingKey: string;
  label: string;
  hint: string;
  defaultValue: unknown;
}) {
  const [state, formAction, isPending] = useActionState(saveJsonSetting, null);
  const id = `setting-${settingKey}`;

  return (
    <form action={formAction} className="space-y-4">
      <StateBanner state={state} />
      <input type="hidden" name="key" value={settingKey} />
      <Field label={label} htmlFor={id} hint={hint}>
        <textarea
          id={id}
          name="value"
          rows={10}
          defaultValue={JSON.stringify(defaultValue, null, 2)}
          aria-describedby={`${id}-hint`}
          className="w-full resize-y rounded-md border border-line bg-surface p-3 font-mono text-xs text-ink transition-colors hover:border-line-strong focus:border-accent focus:outline-none"
        />
      </Field>
      <SubmitButton isPending={isPending} />
    </form>
  );
}
