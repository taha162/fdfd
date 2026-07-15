import { AnimatedValue } from "@/components/ui/animated-value";
import { Container } from "@/components/ui/container";
import { content } from "@/lib/content";

export async function MetricsStrip() {
  const metrics = await content.getMetrics();
  if (metrics.length === 0) return null;

  return (
    <section aria-label="Key numbers" className="border-b border-line">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`flex flex-col-reverse gap-1 px-1 py-8 sm:px-6 ${
                index > 0 ? "lg:border-l lg:border-line" : ""
              } ${index % 2 === 1 ? "border-l border-line lg:border-l" : ""}`}
            >
              <dt className="text-sm text-ink-secondary">
                {metric.label}
                {metric.hint ? (
                  <span className="mt-0.5 block text-xs text-ink-muted">
                    {metric.hint}
                  </span>
                ) : null}
              </dt>
              <dd className="font-mono text-3xl font-medium tracking-tight text-ink">
                <AnimatedValue value={metric.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
