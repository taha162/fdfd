import type { HTMLAttributes, ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type SectionProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
};

export function Section({ className, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-16 sm:py-24", className)} {...props}>
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeaderProps = {
  /** Technical index label, e.g. "01 / System overview". */
  index: string;
  title: string;
  lede?: string;
  className?: string;
};

/**
 * Standard section opener: mono index line, heading, optional lede.
 * Every page section uses this so rhythm and hierarchy stay identical.
 */
export function SectionHeader({
  index,
  title,
  lede,
  className,
}: SectionHeaderProps) {
  return (
    <header className={cn("mb-10 max-w-2xl sm:mb-14", className)}>
      <p className="mb-3 technical-label" aria-hidden="true">
        {index}
      </p>
      <h2 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {lede ? (
        <p className="mt-3 leading-relaxed text-ink-secondary">{lede}</p>
      ) : null}
    </header>
  );
}
