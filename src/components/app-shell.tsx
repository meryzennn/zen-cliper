"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Sidebar } from "@/src/components/sidebar";
import { Topbar } from "@/src/components/topbar";
import type { User } from "@supabase/supabase-js";

type AppShellProps = {
  children: ReactNode;
  user: User | null;
};

export function AppShell({ children, user }: AppShellProps) {
  const pathname = usePathname();

  if (pathname === "/dashboard/editor" || pathname === "/dashboard/success") {
    return <div className="min-h-screen bg-[var(--background)] text-[var(--ink)]">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink)] md:flex">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar initialUser={user} />
        <main className="w-full px-5 py-6 md:px-8 md:py-7">{children}</main>
      </div>
    </div>
  );
}
