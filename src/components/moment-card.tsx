import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import type { Moment } from "@/src/lib/types";

export function MomentCard({ moment }: { moment: Moment }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="relative h-48 overflow-hidden bg-[linear-gradient(135deg,#d8a074,#5b2b1b)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_32%)]" />
        <div className="absolute bottom-3 right-3 rounded bg-black px-1.5 py-1 text-[10px] font-semibold text-white">
          {moment.duration}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-sm font-medium text-[var(--ink)]">{moment.title}</h2>
          <div className="text-right">
            <p className="text-base font-semibold text-[var(--accent)]">{moment.viralScore}</p>
            <p className="text-[9px] uppercase leading-none text-[var(--muted)]">Viral score</p>
          </div>
        </div>
        <p className="mt-3 rounded bg-[var(--surface-muted)] px-2 py-1 font-mono text-[10px] text-[var(--muted)]">
          {moment.start} - {moment.end}
        </p>
        <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">Why it works</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{moment.reason}</p>
        <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">Suggested caption</p>
        <p className="mt-1 rounded-md bg-[var(--surface-muted)] p-3 text-xs leading-5 text-[var(--ink)]">
          {moment.suggestedCaption}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {moment.platforms.map((platform) => (
            <Badge key={platform}>{platform}</Badge>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button href="/dashboard/editor" variant="secondary">
            Edit
          </Button>
          <Button href="/dashboard/editor">Generate Clip</Button>
        </div>
      </div>
    </Card>
  );
}
