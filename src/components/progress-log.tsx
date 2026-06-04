import type { JobLog } from "@/src/lib/types";
import { Card } from "@/src/components/ui/card";

export function ProgressLog({ logs }: { logs: JobLog[] }) {
  return (
    <Card className="bg-white">
      <h2 className="border-b border-[var(--border)] pb-3 text-[11px] font-semibold uppercase tracking-wide text-[var(--muted)]">
        System activity
      </h2>
      <div className="mt-4 grid gap-2 font-mono text-sm">
        {logs.map((log) => (
          <p className="flex flex-wrap gap-2 text-[11px] text-[var(--muted)]" key={log.id}>
            <span>{log.timestamp}</span>
            <span className="font-semibold text-[var(--accent-ink)]">[{log.level}]</span>
            <span className="text-[var(--ink)]">{log.message}</span>
          </p>
        ))}
      </div>
    </Card>
  );
}
