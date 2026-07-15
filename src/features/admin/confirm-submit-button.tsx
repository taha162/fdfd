"use client";

import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type ConfirmSubmitButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Question shown in the native confirm dialog before submitting. */
  confirmMessage: string;
};

/**
 * Submit button for destructive form actions — asks for confirmation before
 * letting the form submit. Uses the platform dialog: dependable, accessible,
 * zero extra bundle.
 */
export function ConfirmSubmitButton({
  confirmMessage,
  className,
  children,
  ...props
}: ConfirmSubmitButtonProps) {
  return (
    <button
      type="submit"
      onClick={(event) => {
        if (!window.confirm(confirmMessage)) event.preventDefault();
      }}
      className={cn(
        "rounded-md px-2.5 py-1.5 text-sm text-danger transition-colors hover:bg-danger/10",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
