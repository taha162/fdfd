import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/features/admin/auth";
import {
  HeroSettingsForm,
  JsonSettingForm,
  ProfileSettingsForm,
} from "@/features/admin/settings/settings-forms";
import { AdminPageHeader } from "@/features/admin/ui";
import {
  defaultAwards,
  defaultHero,
  defaultMetrics,
  defaultPhilosophy,
  defaultProfile,
  defaultWorkshops,
} from "@/lib/content/content-data";
import {
  heroContentSchema,
  profileSchema,
  SETTING_KEYS,
  type HeroContent,
  type Profile,
} from "@/lib/content";

const JSON_SECTIONS = [
  {
    key: SETTING_KEYS.metrics,
    label: "Home page metrics",
    hint: 'Array of { "label", "value", "hint"? } — shown in the strip under the hero.',
    fallback: defaultMetrics,
  },
  {
    key: SETTING_KEYS.philosophy,
    label: "Working principles",
    hint: 'Array of { "title", "description" } — shown on the home page.',
    fallback: defaultPhilosophy,
  },
  {
    key: SETTING_KEYS.awards,
    label: "Awards",
    hint: 'Array of { "title", "issuer"|null, "year"|null } — shown on the About page.',
    fallback: defaultAwards,
  },
  {
    key: SETTING_KEYS.workshops,
    label: "Events & workshops",
    hint: 'Array of { "title", "organizer" } — shown on the About page.',
    fallback: defaultWorkshops,
  },
] as const;

export default async function AdminSettingsPage() {
  const { supabase } = await requireAdmin();

  const { data: rows } = await supabase
    .from("site_settings")
    .select("key, value");
  const settings = new Map(
    (rows ?? []).map((row) => [row.key as string, row.value as unknown]),
  );

  const profile: Profile = (() => {
    const parsed = profileSchema.safeParse(settings.get(SETTING_KEYS.profile));
    return parsed.success ? parsed.data : defaultProfile;
  })();

  const hero: HeroContent = (() => {
    const parsed = heroContentSchema.safeParse(settings.get(SETTING_KEYS.hero));
    return parsed.success ? parsed.data : defaultHero;
  })();

  return (
    <>
      <AdminPageHeader
        title="Site settings"
        description="Profile, hero and list content. Changes go live immediately."
      />

      <div className="max-w-3xl space-y-8">
        <Card className="p-6">
          <h2 className="mb-5 technical-label">Profile</h2>
          <ProfileSettingsForm profile={profile} />
        </Card>

        <Card className="p-6">
          <h2 className="mb-5 technical-label">Hero</h2>
          <HeroSettingsForm hero={hero} />
        </Card>

        {JSON_SECTIONS.map((section) => (
          <Card key={section.key} className="p-6">
            <JsonSettingForm
              settingKey={section.key}
              label={section.label}
              hint={section.hint}
              defaultValue={settings.get(section.key) ?? section.fallback}
            />
          </Card>
        ))}
      </div>
    </>
  );
}
