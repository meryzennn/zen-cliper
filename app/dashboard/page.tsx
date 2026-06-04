import { NewClipForm } from "@/src/components/new-clip-form";
import { Card } from "@/src/components/ui/card";
import { createServerClient } from "@/src/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const [{ count: videoCount }, { count: momentCount }, { count: clipCount }] = await Promise.all([
    supabase.from("videos").select("id", { count: "exact", head: true }),
    supabase.from("moments").select("id", { count: "exact", head: true }),
    supabase.from("clips").select("id", { count: "exact", head: true }),
  ]);

  return (
    <div className="grid gap-8">
      <div>
        <h1 className="text-2xl font-medium text-[var(--ink)]">Create a new clip</h1>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Paste a YouTube link and let Zen Clip create a saved project for analysis.
        </p>
        {!user ? (
          <p className="mt-3 text-xs text-red-600">Not authenticated. Please sign in again.</p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Video projects", value: videoCount ?? 0 },
          { label: "Moments detected", value: momentCount ?? 0 },
          { label: "Clips generated", value: clipCount ?? 0 },
        ].map(({ label, value }) => (
          <Card key={label} className="flex flex-col gap-1">
            <span className="text-2xl font-semibold text-[var(--ink)]">{value}</span>
            <span className="text-xs text-[var(--muted)]">{label}</span>
          </Card>
        ))}
      </div>

      <div className="mx-auto w-full max-w-2xl">
        <NewClipForm />
      </div>
    </div>
  );
}
