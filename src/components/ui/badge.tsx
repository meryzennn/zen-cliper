import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  tone?: "neutral" | "accent" | "success";
};

const tones = {
  neutral: "bg-[var(--surface-muted)] text-[var(--muted)]",
  accent: "bg-[var(--accent-soft)] text-[var(--accent-ink)]",
  success: "bg-[#ecf7ed] text-[#315f38]",
};

export function Badge({ children, tone = "neutral", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium", tones[tone], className)}
      {...props}
    >
      {children}
    </span>
  );
}
