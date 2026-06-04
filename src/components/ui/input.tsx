import type { InputHTMLAttributes } from "react";
import { cn } from "@/src/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "min-h-9 w-full rounded-md border border-[var(--border)] bg-white px-3 text-xs text-[var(--ink)] outline-none transition placeholder:text-[var(--soft)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(163,59,31,0.14)]",
        className,
      )}
      {...props}
    />
  );
}
