"use client";

import { useState } from "react";

import { Markdown } from "@/components/ui/markdown";
import { cn } from "@/lib/utils";

type MarkdownEditorProps = {
  id: string;
  name: string;
  defaultValue?: string;
  rows?: number;
};

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded px-2.5 py-1 text-xs transition-colors",
        active ? "bg-surface-2 text-ink" : "text-ink-muted hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}

/**
 * Markdown editor with live preview for long-form content. Markdown (over a
 * WYSIWYG editor) keeps content portable, diff-able and safe to render.
 */
export function MarkdownEditor({
  id,
  name,
  defaultValue = "",
  rows = 8,
}: MarkdownEditorProps) {
  const [value, setValue] = useState(defaultValue);
  const [mode, setMode] = useState<"write" | "preview">("write");

  return (
    <div className="rounded-md border border-line bg-surface transition-colors focus-within:border-accent">
      <div className="flex items-center gap-1 border-b border-line px-2 py-1.5">
        <ModeButton active={mode === "write"} onClick={() => setMode("write")}>
          Write
        </ModeButton>
        <ModeButton
          active={mode === "preview"}
          onClick={() => setMode("preview")}
        >
          Preview
        </ModeButton>
        <span className="ml-auto font-mono text-[0.625rem] tracking-[0.18em] text-ink-muted uppercase">
          Markdown
        </span>
      </div>

      {mode === "write" ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="w-full resize-y bg-transparent p-3 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
        />
      ) : (
        <>
          {/* Keep the value in the form while the textarea is unmounted. */}
          <input type="hidden" name={name} value={value} />
          <div className="max-h-96 overflow-y-auto p-4">
            <Markdown className="prose-sm">
              {value.trim() || "*Nothing to preview.*"}
            </Markdown>
          </div>
        </>
      )}
    </div>
  );
}
