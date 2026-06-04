import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";

export default function SuccessPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-16">
      <div className="w-full max-w-3xl text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#dc7d5f] text-white">✓</div>
        <h1 className="mt-6 text-3xl font-medium">Clip generated successfully</h1>
        <p className="mt-2 text-xs text-[var(--muted)]">Your high-quality AI clip is ready for review.</p>

        <Card className="mt-8 grid gap-5 p-4 text-left md:grid-cols-[1fr_1.1fr]">
          <div className="relative grid min-h-52 place-items-center overflow-hidden rounded-md bg-[linear-gradient(135deg,#1d1714,#8c3f21,#e9b18d)]">
            <span className="grid h-16 w-16 place-items-center border border-white/80 bg-black/20 text-3xl text-white">▶</span>
          </div>
          <div className="grid gap-4">
            <dl className="grid grid-cols-2 gap-3 rounded-md bg-[var(--surface-muted)] p-3 text-[10px] uppercase tracking-wide text-[var(--muted)]">
              <div>
                <dt className="font-semibold text-[var(--ink)]">Duration</dt>
                <dd>—</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ink)]">Format</dt>
                <dd>MP4</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ink)]">Quality</dt>
                <dd>720p</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--ink)]">Subtitle</dt>
                <dd>ON</dd>
              </div>
            </dl>
            <Button className="w-full">Download Clip</Button>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="secondary">Save to Library</Button>
              <Button href="/dashboard" variant="secondary">Create Another</Button>
            </div>
          </div>
        </Card>
        <Card className="mt-6 bg-[var(--surface-muted)] p-4 text-left">
          <p className="text-xs leading-5 text-[var(--muted)]">
            Temporary source files are deleted after 1 hour. Saved clips remain securely in your library for future access.
          </p>
        </Card>
      </div>
    </main>
  );
}
