import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const variants = {
  primary:
    "bg-[var(--accent)] text-white hover:bg-[var(--accent-strong)] focus-visible:outline-[var(--accent)]",
  secondary:
    "border border-[var(--border)] bg-white text-[var(--ink)] hover:bg-[var(--surface-muted)] focus-visible:outline-[var(--accent)]",
  ghost:
    "text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] focus-visible:outline-[var(--accent)]",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex min-h-9 items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link className={classes} href={href}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
