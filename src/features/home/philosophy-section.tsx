import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeader } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { content } from "@/lib/content";
import { staggerDelay } from "@/lib/motion";

export async function PhilosophySection() {
  const principles = await content.getPhilosophy();
  if (principles.length === 0) return null;

  return (
    <Section className="border-t border-line">
      <SectionHeader
        index="03 / Approach"
        title="Working principles"
        lede="The rules that shape how the work gets made — on the page and in the machine."
      />
      <ul className="grid gap-4 sm:grid-cols-2">
        {principles.map((principle, index) => (
          <li key={principle.title}>
            <Reveal delay={staggerDelay(index)} className="h-full">
              <SpotlightCard>
                <Card className="h-full p-6">
                  <p className="technical-label" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-semibold">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {principle.description}
                  </p>
                </Card>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
