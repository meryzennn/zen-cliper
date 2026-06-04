"use client";

import { useState } from "react";
import { Card } from "@/src/components/ui/card";
import { getSupabaseBrowserClient } from "@/src/lib/supabase/client";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = getSupabaseBrowserClient();

  async function handleGoogleLogin() {
    setLoading(true);
    setError(null);

    const searchParams = new URLSearchParams(window.location.search);
    const callbackUrl = new URL("/auth/callback", window.location.origin);
    callbackUrl.searchParams.set("next", searchParams.get("next") ?? "/dashboard");

    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: callbackUrl.toString(),
      },
    });

    if (signInError) {
      setError(signInError.message);
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[var(--background)] px-4 py-12 text-[var(--ink)]">
      <Card className="w-full max-w-sm p-8 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
          ZC
        </div>
        <h1 className="mt-5 text-2xl font-medium text-[var(--accent)]">Zen Clip</h1>
        <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
          Editorial AI clipping for modern creators.
        </p>
        <button
          className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[var(--ink)] ring-1 ring-[var(--border)] transition duration-200 hover:bg-[var(--surface-muted)] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={loading}
          onClick={handleGoogleLogin}
          type="button"
        >
          <span className="font-bold text-[#4285f4]">G</span>
          {loading ? "Redirecting..." : "Continue with Google"}
        </button>
        {error ? <p className="mt-3 text-[11px] text-red-600">{error}</p> : null}
        <p className="mt-5 border-t border-[var(--border)] pt-4 text-[11px] leading-5 text-[var(--muted)]">
          Your account is used to save projects and generated clips.
        </p>
      </Card>
    </main>
  );
}
