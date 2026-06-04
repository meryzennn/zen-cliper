import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[var(--border)] bg-white p-5",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
