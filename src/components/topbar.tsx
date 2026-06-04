"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/src/components/ui/input";
import { getSupabaseBrowserClient } from "@/src/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

type TopbarProps = {
  initialUser: User | null;
};

export function Topbar({ initialUser }: TopbarProps) {
  const [user, setUser] = useState<User | null>(initialUser);
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();
  const supabase = getSupabaseBrowserClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user ?? null));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const name: string = user?.user_metadata?.full_name ?? "";
  const email: string = user?.email ?? "";
  const avatar: string = user?.user_metadata?.avatar_url ?? "";
  const initials = name
    ? name.split(" ").map((n: string) => n[0]).slice(0, 2).join("").toUpperCase()
    : email.slice(0, 2).toUpperCase() || "?";

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-5 md:px-8"
    >
      <div className="w-full max-w-xs">
        <label className="sr-only" htmlFor="project-search">Search projects</label>
        <Input id="project-search" placeholder="Search projects" type="search" />
      </div>

      <div className="relative ml-4 shrink-0">
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="flex items-center gap-2 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          aria-label="User menu"
        >
          <span className="hidden text-xs text-[var(--muted)] md:block">
            {name || email || "Not authenticated"}
          </span>
          <div className="h-8 w-8 overflow-hidden rounded-full bg-[var(--ink)] ring-2 ring-[var(--border)]">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatar} alt={name || "avatar"} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
            ) : (
              <span className="grid h-full w-full place-items-center text-[10px] font-semibold text-white">
                {initials}
              </span>
            )}
          </div>
        </button>

        {menuOpen && (
          <>
            {/* backdrop */}
            <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
            <div className="absolute right-0 top-10 z-20 w-56 rounded-xl border border-[var(--border)] bg-white py-1 shadow-lg">
              {email && (
                <div className="border-b border-[var(--border)] px-4 py-3">
                  <p className="truncate text-xs font-medium text-[var(--ink)]">{name || email}</p>
                  <p className="truncate text-[11px] text-[var(--muted)]">{email}</p>
                </div>
              )}
              {!email && (
                <div className="border-b border-[var(--border)] px-4 py-3">
                  <p className="text-xs font-medium text-red-600">Not authenticated</p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">Please sign in again.</p>
                </div>
              )}
              <button
                onClick={handleSignOut}
                className="w-full px-4 py-2 text-left text-xs text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              >
                Sign out
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
