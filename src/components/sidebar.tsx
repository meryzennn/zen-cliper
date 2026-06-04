"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/src/lib/utils";

const items = [
  { label: "Dashboard", href: "/dashboard", exact: true },
  { label: "New Clip", href: "/dashboard/new" },
  { label: "Projects", href: "/dashboard/projects" },
  { label: "Moments", href: "/dashboard/moments" },
  { label: "Generated Clips", href: "/dashboard/clips" },
  { label: "Settings", href: "/dashboard/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{ viewTransitionName: "dashboard-sidebar" }} className="flex border-b border-[var(--border)] bg-[var(--surface-muted)] p-3 md:min-h-screen md:w-56 md:flex-col md:border-b-0 md:border-r">
      <Link className="mb-6 flex items-center gap-3 rounded-md px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href="/">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-white">
          ZC
        </span>
        <span>
          <span className="block text-sm font-semibold text-[var(--accent)]">Zen Clip</span>
          <span className="block text-[11px] text-[var(--muted)]">AI Clipper</span>
        </span>
      </Link>
      <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto md:grid md:overflow-visible">
        {items.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              className={cn(
                "whitespace-nowrap rounded-md px-3 py-2 text-xs font-medium text-[var(--muted)] transition hover:bg-white hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
                isActive && "bg-white text-[var(--ink)] shadow-sm",
              )}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
