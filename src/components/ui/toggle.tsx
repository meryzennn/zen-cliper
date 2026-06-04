import type { InputHTMLAttributes } from "react";

type ToggleProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

export function Toggle({ label, defaultChecked, ...props }: ToggleProps) {
  return (
    <label className="flex items-center justify-between gap-4 text-xs font-medium text-[var(--ink)]">
      <span>{label}</span>
      <span className="relative inline-flex h-5 w-9 items-center">
        <input
          className="peer sr-only"
          defaultChecked={defaultChecked}
          type="checkbox"
          {...props}
        />
        <span className="absolute inset-0 rounded-full bg-[var(--surface-strong)] transition peer-checked:bg-[var(--accent)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent)]" />
        <span className="absolute left-0.5 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-4" />
      </span>
    </label>
  );
}
