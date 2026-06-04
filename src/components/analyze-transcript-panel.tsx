"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";

type AnalyzeTranscriptPanelProps = {
  videoId: string;
};

export function AnalyzeTranscriptPanel({ videoId }: AnalyzeTranscriptPanelProps) {
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>(["Waiting for transcript input."]);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setLogs(["Validating transcript.", "Sending transcript to Gemini."]);

    const response = await fetch(`/api/videos/${videoId}/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ transcript }),
    });

    const payload = (await response.json().catch(() => ({}))) as {
      error?: string;
      moments?: unknown[];
    };

    if (!response.ok) {
      setLoading(false);
      setError(payload.error ?? "Could not generate AI moments.");
      setLogs((currentLogs) => [...currentLogs, "Analysis failed."]);
      return;
    }

    setLogs((currentLogs) => [
      ...currentLogs,
      `Inserted ${payload.moments?.length ?? 0} AI moments.`,
      "Opening moments preview.",
    ]);
    router.push(`/dashboard/moments?videoId=${videoId}`);
  }

  return (
    <Card>
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div>
          <label className="text-base font-medium text-[var(--ink)]" htmlFor="transcript">
            Transcript or captions
          </label>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Paste the video transcript for now. Automatic caption extraction will be added later.
          </p>
        </div>
        <textarea
          className="min-h-56 w-full rounded-md border border-[var(--border)] bg-white p-3 text-xs leading-5 text-[var(--ink)] outline-none transition placeholder:text-[var(--soft)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[rgba(163,59,31,0.14)]"
          disabled={loading}
          id="transcript"
          onChange={(event) => setTranscript(event.target.value)}
          placeholder="Paste transcript text with timestamps if available..."
          value={transcript}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-[var(--muted)]">
            {transcript.length.toLocaleString()} characters
          </p>
          <Button disabled={loading} type="submit">
            {loading ? "Generating..." : "Generate AI Moments"}
          </Button>
        </div>
        {error ? <p className="text-xs text-red-600">{error}</p> : null}
      </form>

      <div className="mt-5 rounded-md bg-[var(--log)] p-4 font-mono text-[11px] leading-5 text-[var(--muted)]">
        {logs.map((log) => (
          <p key={log}>[{loading ? "AI" : "OK"}] {log}</p>
        ))}
      </div>
    </Card>
  );
}
