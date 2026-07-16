import { content } from "@/lib/content";
import { getI18n } from "@/lib/i18n/server";
import { cn } from "@/lib/utils";

function MarqueeRow({
  items,
  direction,
  highlight,
}: {
  items: string[];
  direction: "left" | "right";
  highlight?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="marquee-mask overflow-hidden py-3.5 select-none"
    >
      <div
        className={cn(
          "flex w-max items-center gap-10",
          direction === "left" ? "marquee-track-left" : "marquee-track-right",
        )}
      >
        {/* Two identical copies make the loop seamless (track shifts by 50%). */}
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-10">
            {items.map((item, index) => (
              <span
                key={`${copy}-${index}`}
                className={cn(
                  "flex items-center gap-10 font-mono text-xs tracking-[0.22em] whitespace-nowrap uppercase",
                  item === highlight ? "text-accent" : "text-ink-muted",
                )}
              >
                {item}
                <span
                  aria-hidden="true"
                  className="text-[0.5rem] text-accent/60"
                >
                  ◆
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Two counter-scrolling ticker bars: capabilities travelling one way,
 * availability status travelling the other — a control-room departure board.
 * Screen readers get a static summary; reduced motion freezes both tracks
 * (the global override collapses the animation), leaving readable text.
 */
export async function SkillsMarquee() {
  const [skills, profile, { t }] = await Promise.all([
    content.getSkills(),
    content.getProfile(),
    getI18n(),
  ]);

  const skillNames = skills.map((skill) => skill.name);
  const openToWork = t.home.openToWork;
  const statusItems = [openToWork, profile.availability, profile.location];

  if (skillNames.length === 0) return null;

  return (
    <section
      aria-label={t.home.capabilitiesLabel}
      className="border-y border-line"
    >
      <p className="sr-only">
        {skillNames.join("، ")} — {openToWork} · {profile.availability} ·{" "}
        {profile.location}.
      </p>
      <div className="divide-y divide-line">
        <MarqueeRow items={skillNames} direction="left" />
        <MarqueeRow
          items={statusItems}
          direction="right"
          highlight={openToWork}
        />
      </div>
    </section>
  );
}
