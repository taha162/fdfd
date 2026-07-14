import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { cn } from "@/lib/utils";

/**
 * Renders trusted-author Markdown (project write-ups, biographies).
 * Raw HTML is skipped — content authors use Markdown syntax only, which
 * keeps the renderer XSS-safe without a sanitizer dependency.
 */
export function Markdown({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "prose max-w-none prose-invert",
        "prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-ink",
        "prose-p:text-ink-secondary prose-strong:text-ink prose-li:text-ink-secondary",
        "prose-a:text-accent prose-a:no-underline hover:prose-a:underline",
        "prose-code:text-accent-bright prose-code:before:content-none prose-code:after:content-none",
        "prose-blockquote:border-l-accent prose-blockquote:text-ink-secondary prose-hr:border-line",
        className,
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
        {children}
      </ReactMarkdown>
    </div>
  );
}
