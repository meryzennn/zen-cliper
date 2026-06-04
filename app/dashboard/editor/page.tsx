import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Select } from "@/src/components/ui/select";
import { Toggle } from "@/src/components/ui/toggle";

export default function EditorPage() {
  return (
    <div className="min-h-screen">
      <header className="grid h-14 grid-cols-3 items-center border-b border-[var(--border)] px-6">
        <Link className="text-xs text-[var(--muted)]" href="/dashboard/moments">
          Back to moments
        </Link>
        <h1 className="text-center text-base font-medium">Clip Editor</h1>
        <div className="justify-self-end">
          <Button href="/dashboard/success">Generate Final Clip</Button>
        </div>
      </header>

      <main className="grid min-h-[calc(100vh-56px)] lg:grid-cols-[1fr_380px]">
        <section className="grid place-items-center px-6 py-8">
          <div className="grid w-full max-w-xl gap-6">
            <div className="relative mx-auto h-[520px] w-[310px] overflow-hidden rounded-lg bg-[linear-gradient(155deg,#251d19,#a85a35)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,.22),transparent_30%)]" />
              <div className="absolute inset-x-9 bottom-24 rounded-md bg-black/70 px-3 py-2 text-center text-xl font-bold leading-tight text-white">
                AI makes editing effortless.
              </div>
            </div>

            <Card className="p-4">
              <div className="flex items-center justify-between text-[10px] text-[var(--muted)]">
                <span>00:12.4</span>
                <span className="flex gap-4">Undo Redo</span>
                <span>00:45.0</span>
              </div>
              <div aria-label="Trim handles" className="mt-3 h-16 rounded bg-[var(--surface-muted)] p-3">
                <div className="relative h-full bg-[repeating-linear-gradient(90deg,#eaded9_0,#eaded9_2px,transparent_2px,transparent_7px)]">
                  <span className="absolute left-[20%] top-1/2 h-10 w-3 -translate-y-1/2 rounded-sm bg-white ring-1 ring-[var(--border)]" />
                  <span className="absolute right-[30%] top-1/2 h-10 w-3 -translate-y-1/2 rounded-sm bg-white ring-1 ring-[var(--border)]" />
                </div>
              </div>
            </Card>
          </div>
        </section>

        <aside className="border-t border-[var(--border)] bg-white lg:border-l lg:border-t-0">
          <div className="border-b border-[var(--border)] p-5">
            <h2 className="text-lg font-medium">Settings</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">Configure clip output and subtitles.</p>
          </div>

          <div className="grid gap-5 p-5">
            <section>
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                Subtitle style
              </p>
              <div className="grid grid-cols-3 gap-3">
                {["Bold", "Clean", "Podcast"].map((preset) => (
                  <button
                    className="rounded-md border border-[var(--border)] bg-white p-4 text-xs font-medium text-[var(--ink)]"
                    key={preset}
                    type="button"
                  >
                    <span className="block text-lg">Aa</span>
                    {preset}
                  </button>
                ))}
              </div>
            </section>

            <Select defaultValue="Hanken Grotesk" label="Font Family" options={["Hanken Grotesk", "Inter", "Arial"]} />
            <label className="grid gap-2 text-xs font-medium">
              Size
              <input className="accent-[var(--accent)]" defaultValue="42" max="64" min="24" type="range" />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <Select defaultValue="Bold" label="Weight" options={["Reg", "Bold"]} />
              <Select defaultValue="Bottom" label="Position" options={["Top", "Center", "Bottom"]} />
            </div>

            <div className="grid gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3">
              <Toggle label="Text Stroke" />
              <Toggle defaultChecked label="Background Box" />
            </div>

            <section className="border-t border-[var(--border)] pt-5">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                Output specs
              </p>
              <div className="grid grid-cols-3 gap-3 text-xs">
                {["9:16", "1:1", "16:9"].map((ratio) => (
                  <button className="rounded-md border border-[var(--border)] bg-white px-3 py-4 text-center" key={ratio} type="button">
                    {ratio}
                  </button>
                ))}
              </div>
            </section>
          </div>
        </aside>
      </main>
    </div>
  );
}
