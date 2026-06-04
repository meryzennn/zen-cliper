import Link from "next/link";
import { AnalyzeTranscriptPanel } from "@/src/components/analyze-transcript-panel";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { isMissingColumnError } from "@/src/lib/supabase-errors";
import { createServerClient } from "@/src/lib/supabase/server";
import type { Database } from "@/src/lib/database.types";

type VideoRow = Pick<
  Database["public"]["Tables"]["videos"]["Row"],
  "id" | "youtube_url" | "title" | "channel" | "duration" | "thumbnail_url" | "status" | "created_at"
>;

const WORKFLOW_STEPS = [
  "Fetching metadata",
  "Reading captions",
  "Sending to Gemini", // TODO: integrate Gemini transcript analysis.
  "Detecting viral moments", // TODO: insert detected moments into Supabase.
  "Preparing preview",
];

type AnalyzePageProps = {
  searchParams: Promise<{ videoId?: string }>;
};

export default async function AnalyzePage({ searchParams }: AnalyzePageProps) {
  const { videoId } = await searchParams;

  if (!videoId) {
    return (
      <div className="grid gap-4">
        <h1 className="text-2xl font-medium">Analyze Video</h1>
        <p className="text-sm text-red-600">
          Missing video ID.{" "}
          <Link href="/dashboard" className="underline">
            Create a new clip
          </Link>
          .
        </p>
      </div>
    );
  }

  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="grid gap-4">
        <h1 className="text-2xl font-medium">Analyze Video</h1>
        <p className="text-sm text-red-600">
          Not authenticated.{" "}
          <Link href="/login" className="underline">
            Sign in again
          </Link>
          .
        </p>
      </div>
    );
  }

  let videoResponse = await supabase
    .from("videos")
    .select("id, youtube_url, title, channel, duration, thumbnail_url, status, created_at")
    .eq("id", videoId)
    .maybeSingle();

  if (isMissingColumnError(videoResponse.error, "status")) {
    const fallbackResponse = await supabase
      .from("videos")
      .select("id, youtube_url, title, channel, duration, thumbnail_url, created_at")
      .eq("id", videoId)
      .maybeSingle();

    videoResponse = {
      ...fallbackResponse,
      data: fallbackResponse.data
        ? {
            ...fallbackResponse.data,
            status: "pending",
          }
        : null,
    } as typeof videoResponse;
  }

  const video = videoResponse.data as VideoRow | null;
  const error = videoResponse.error;

  if (error || !video) {
    return (
      <div className="grid gap-4">
        <h1 className="text-2xl font-medium">Analyze Video</h1>
        <p className="text-sm text-red-600">
          Video not found, or you do not have access to it.
        </p>
        <Button href="/dashboard/projects" variant="secondary">
          Back to projects
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-medium">Processing Clip</h1>
          <p className="mt-2 text-xs text-[var(--muted)]">
            Video project saved. Paste a transcript to generate AI moment candidates.
          </p>
        </div>
        <Badge tone="neutral">{video.status}</Badge>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_0.82fr]">
        <Card>
          <div className="flex flex-col gap-5 sm:flex-row">
            <div className="grid min-h-44 flex-1 place-items-end rounded-md bg-[linear-gradient(135deg,#b9c3bd,#55433d)] p-3 text-[10px] font-semibold text-white">
              <span className="rounded bg-black px-1.5 py-1">{video.duration || "pending"}</span>
            </div>
            <div className="flex-1">
              <h2 className="mt-3 break-all text-base font-medium">
                {video.title || video.youtube_url}
              </h2>
              <p className="mt-2 text-[11px] text-[var(--muted)]">
                URL: <span className="break-all">{video.youtube_url}</span>
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">
                Channel: {video.channel || "Pending metadata"}
              </p>
              <p className="mt-1 text-[11px] text-[var(--muted)]">
                Added: {new Date(video.created_at).toLocaleDateString()}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-medium">Workflow Status</h2>
          <ol className="mt-4 grid gap-4">
            {WORKFLOW_STEPS.map((step, index) => (
              <li className="flex items-center gap-3 text-xs text-[var(--ink)]" key={step}>
                <span className="grid h-5 w-12 shrink-0 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)] text-[10px] text-[var(--muted)]">
                  {index < 2 ? "done" : "wait"}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <Button
            className="mt-6 w-full"
            href={`/dashboard/moments?videoId=${video.id}`}
            variant="secondary"
          >
            Continue to moments preview
          </Button>
        </Card>
      </div>
      <AnalyzeTranscriptPanel videoId={video.id} />
    </div>
  );
}
