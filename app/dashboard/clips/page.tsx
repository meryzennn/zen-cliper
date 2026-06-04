import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";

export default function ClipsPage() {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-[var(--ink)]">Generated Clips</h1>
          <p className="mt-1 text-xs text-[var(--muted)]">All clips you&apos;ve generated. Downloads expire after 24 hours.</p>
        </div>
        <Button href="/dashboard/new">New Clip</Button>
      </div>

      <Card className="py-16 text-center">
        <p className="text-sm text-[var(--ink)]">No clips yet.</p>
        <p className="mt-1 text-xs text-[var(--muted)]">Generate your first clip to see it here.</p>
        <Button href="/dashboard/new" className="mt-6" variant="secondary">
          Analyze a video
        </Button>
      </Card>
    </div>
  );
}
