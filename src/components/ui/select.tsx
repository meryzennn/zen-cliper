import type { SelectHTMLAttributes } from "react";
import { cn } from "@/src/lib/utils";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: string[];
};

export function Select({ label, options, className, ...props }: SelectProps) {
  return (
    <label className="grid gap-2 text-xs font-medium text-[var(--ink)]">
      {label}
      <select
        className={cn(
          "min-h-9 rounded-md border border-[var(--border)] bg-white px-3 text-xs outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(163,59,31,0.14)]",
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
