import Link from "next/link";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";

const demoMoments = [
  { id: "1", duration: "23s", title: "The Epiphany Moment", reason: "A direct hook, strong contrast, and a clear promise make this easy to repackage.", viralScore: 94 },
  { id: "2", duration: "45s", title: "The Controversy Addressed", reason: "The speaker challenges common advice, then resolves the tension with a specific correction.", viralScore: 88 },
];

const demoLogs = [
  { id: "1", timestamp: "00:01", level: "OK", message: "Metadata fetched" },
  { id: "2", timestamp: "00:04", level: "OK", message: "Captions found" },
  { id: "3", timestamp: "00:07", level: "AI", message: "Sending transcript to Gemini" },
  { id: "4", timestamp: "00:12", level: "AI", message: "Detecting viral moments" },
  { id: "5", timestamp: "00:18", level: "DONE", message: "7 moments found" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--ink)]">
      <header style={{ viewTransitionName: "site-header" }} className="flex h-11 items-center justify-between border-b border-[var(--border)] px-4 md:px-7">
        <Link className="rounded-md text-sm font-semibold text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]" href="/">
          Zen Clip
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-5 text-[11px] font-medium text-[var(--muted)] md:flex">
          <a className="hover:text-[var(--ink)]" href="#features">
            Features
          </a>
          <a className="hover:text-[var(--ink)]" href="#how-it-works">
            How it works
          </a>
          <a className="hover:text-[var(--ink)]" href="#pricing">
            Pricing
          </a>
        </nav>
        <div className="flex items-center gap-3 text-[11px] text-[var(--muted)]">
          <Link href="/login">Log in</Link>
          <Button href="/login" className="min-h-7 rounded-full px-3 py-1 text-[11px]">
            Continue with Google
          </Button>
        </div>
      </header>

      <section className="mx-auto w-full max-w-5xl px-5 pb-8 pt-16 text-center">
        <h1 className="text-3xl font-medium leading-tight text-[var(--ink)] md:text-4xl">
          Find viral moments from YouTube videos.
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-xs leading-5 text-[var(--muted)]">
          Paste a link, let AI detect high-potential moments, preview subtitles, and generate short clips.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          {/* TODO: Connect this to real Google Auth when backend auth is added. */}
          <Button href="/login" className="rounded-full px-5">
            Start with Google
          </Button>
          <Button href="/dashboard/moments" className="rounded-full px-5" variant="secondary">
            View demo
          </Button>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5">
        <Card className="overflow-hidden p-0">
          <div className="flex h-9 items-center gap-2 border-b border-[var(--border)] bg-[var(--surface-muted)] px-3">
            <span className="h-2 w-2 rounded-full bg-[#e8b4a3]" />
            <span className="h-2 w-2 rounded-full bg-[#ebc6b8]" />
            <span className="h-2 w-2 rounded-full bg-[#f0d9d0]" />
            <div className="mx-auto hidden w-80 rounded-sm border border-[var(--border)] bg-white px-3 py-1 text-left text-[10px] text-[var(--soft)] sm:block">
              https://youtube.com/watch?v=...
            </div>
          </div>
          <div className="grid md:grid-cols-[1fr_270px]">
            <div className="p-5">
              <div className="rounded-md bg-white">
                <h2 className="text-base font-medium">Create New Clip</h2>
                <p className="mt-1 text-xs text-[var(--muted)]">Paste a YouTube URL to begin AI analysis.</p>
                <div className="mt-4 flex gap-2">
                  <Input defaultValue="https://youtube.com/watch?v=..." readOnly />
                  <Button href="/dashboard/analyze">Analyze</Button>
                </div>
              </div>
              <div className="mt-6">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Detected moments
                </p>
                <div className="grid gap-3">
                  {demoMoments.slice(0, 2).map((moment) => (
                    <div className="grid grid-cols-[64px_1fr_auto] gap-3 rounded-md border border-[var(--border)] bg-white p-3" key={moment.id}>
                      <div className="grid h-12 place-items-center rounded-sm bg-[var(--surface-muted)] text-[10px] text-[var(--muted)]">
                        {moment.duration}
                      </div>
                      <div>
                        <p className="text-xs font-semibold">{moment.title}</p>
                        <p className="mt-1 text-[11px] leading-4 text-[var(--muted)]">{moment.reason.slice(0, 72)}...</p>
                      </div>
                      <Badge tone="accent">{moment.viralScore}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <aside className="border-t border-[var(--border)] bg-[var(--log)] p-5 md:border-l md:border-t-0">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-wide text-[var(--muted)]">System log</p>
              <div className="grid gap-3 font-mono text-[10px] leading-4 text-[var(--muted)]">
                {demoLogs.map((log) => (
                  <p className="grid grid-cols-[44px_32px_1fr] gap-2" key={log.id}>
                    <span>{log.timestamp}</span>
                    <span className="text-[var(--accent)]">[{log.level}]</span>
                    <span>{log.message}</span>
                  </p>
                ))}
              </div>
            </aside>
          </div>
        </Card>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 py-16 text-center" id="features">
        <h2 className="text-2xl font-medium">Editorial control, AI speed.</h2>
        <div className="mt-8 grid gap-5 text-left md:grid-cols-3">
          {[
            ["Smart Detection", "Our models look for high-engagement signals, hooks, and punchlines automatically."],
            ["Perfect Subtitles", "Generate accurate, punchy subtitles with one click. Edit them in our clean interface."],
            ["Auto-Reframe", "Intelligently track speakers to reframe landscape video into perfect vertical clips."],
          ].map(([title, copy]) => (
            <Card className="min-h-36" key={title}>
              <div className="mb-6 text-lg text-[var(--accent)]">✣</div>
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{copy}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto w-full max-w-5xl px-5 pb-16 text-center" id="how-it-works">
        <h2 className="text-2xl font-medium">From URL to clip in minutes.</h2>
        <div className="mt-10 grid gap-0 text-left md:grid-cols-4">
          {[
            ["01", "Paste URL", "Drop any YouTube link into the dashboard. We fetch the transcript and metadata automatically."],
            ["02", "AI Analysis", "Our model scans for high-engagement moments — hooks, punchlines, emotional peaks — and scores each one."],
            ["03", "Review & Edit", "Preview each moment with its auto-generated subtitles. Trim, reframe, and adjust subtitle style."],
            ["04", "Export", "Download your clip as MP4. Ready for TikTok, Reels, or Shorts."],
          ].map(([step, title, copy]) => (
            <div className="relative border-l border-[var(--border)] px-6 pb-10 first:border-l-0 first:pl-0" key={step}>
              <span className="mb-3 block font-mono text-[10px] text-[var(--accent)]">{step}</span>
              <h3 className="text-sm font-semibold">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="mx-auto w-full max-w-5xl px-5 pb-20 text-center" id="pricing">
        <h2 className="text-2xl font-medium">Free, forever.</h2>
        <p className="mx-auto mt-3 max-w-sm text-xs leading-5 text-[var(--muted)]">
          No credit card. No trial period. Zen Clip is free while we&apos;re in early access.
        </p>
        <div className="mt-10 mx-auto max-w-xs rounded-xl border border-[var(--border)] bg-white p-7 text-left shadow-sm">
          <div className="flex items-end gap-1">
            <span className="text-3xl font-semibold text-[var(--ink)]">$0</span>
            <span className="mb-1 text-xs text-[var(--muted)]">/ month</span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--muted)]">Early access — all features included.</p>
          <ul className="mt-6 grid gap-3 text-xs text-[var(--ink)]">
            {[
              "Unlimited YouTube video analysis",
              "AI moment detection & scoring",
              "Subtitle generation & editor",
              "Auto-reframe for vertical clips",
              "MP4 export (720p)",
            ].map((feat) => (
              <li className="flex items-center gap-2" key={feat}>
                <span className="text-[var(--accent)]">✓</span>
                {feat}
              </li>
            ))}
          </ul>
          <Button href="/login" className="mt-8 w-full rounded-full">
            Get started free
          </Button>
        </div>
      </section>

      <footer className="flex items-center justify-between border-t border-[var(--border)] px-7 py-5 text-[10px] text-[var(--muted)]">
        <span>© 2024 Zen Clip AI</span>
        <span className="flex gap-5">
          <a href="#pricing">Terms</a>
          <a href="#pricing">Privacy</a>
          <a href="#pricing">Help</a>
        </span>
      </footer>
    </main>
  );
}
