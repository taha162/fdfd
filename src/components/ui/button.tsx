import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-[color,background-color,border-color,transform] duration-200 ease-precise select-none active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        primary: "bg-accent text-accent-ink hover:bg-accent-bright",
        secondary:
          "border border-line bg-surface/70 text-ink backdrop-blur-md hover:border-line-strong hover:bg-surface-2/80",
        ghost: "text-ink-secondary hover:bg-surface hover:text-ink",
        danger:
          "border border-danger/40 bg-transparent text-danger hover:bg-danger/10",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

/**
 * For link-shaped buttons, apply `buttonVariants()` to a `<Link>` instead of
 * nesting interactive elements.
 */
export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
