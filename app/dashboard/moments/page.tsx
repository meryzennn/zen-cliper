import Link from "next/link";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { isMissingColumnError } from "@/src/lib/supabase-errors";
import { createServerClient } from "@/src/lib/supabase/server";
import type { Database } from "@/src/lib/database.types";

type VideoSummary = Pick<Database["public"]["Tables"]["videos"]["Row"], "id" | "youtube_url" | "status">;
type MomentSummary = Pick<
  Database["public"]["Tables"]["moments"]["Row"],
  | "id"
  | "title"
  | "start"
  | "end"
  | "duration"
  | "viral_score"
  | "reason"
  | "suggested_caption"
  | "hashtags"
  | "platforms"
  | "transcript_excerpt"
>;

type MomentsPageProps = {
  searchParams: Promise<{ videoId?: string }>;
};

export default async function MomentsPage({ searchParams }: MomentsPageProps) {
  const { videoId } = await searchParams;
  const supabase = await createServerClient();

  let videoResponse = videoId
    ? await supabase
        .from("videos")
        .select("id, youtube_url, status")
        .eq("id", videoId)
        .maybeSingle()
    : { data: null };

  if ("error" in videoResponse && isMissingColumnError(videoResponse.error, "status") && videoId) {
    const fallbackResponse = await supabase
      .from("videos")
      .select("id, youtube_url")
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

  const video = videoResponse.data as VideoSummary | null;

  let momentsResponse = videoId
    ? await supabase
        .from("moments")
        .select("id, title, start, end, duration, viral_score, reason, suggested_caption, hashtags, platforms, transcript_excerpt")
        .eq("video_id", videoId)
        .order("viral_score", { ascending: false })
    : { data: [], error: null };

  if (
    (isMissingColumnError(momentsResponse.error, "hashtags") ||
      isMissingColumnError(momentsResponse.error, "transcript_excerpt")) &&
    videoId
  ) {
    const fallbackResponse = await supabase
      .from("moments")
      .select("id, title, start, end, duration, viral_score, reason, suggested_caption, platforms")
      .eq("video_id", videoId)
      .order("viral_score", { ascending: false });

    momentsResponse = {
      ...fallbackResponse,
      data: fallbackResponse.data?.map((moment) => ({
        ...moment,
        hashtags: [],
        transcript_excerpt: "",
      })),
    } as typeof momentsResponse;
  }

  const moments = momentsResponse.data as MomentSummary[];
  const error = momentsResponse.error;

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-4xl font-medium">Potential viral moments</h1>
        <p className="mt-3 max-w-3xl text-xs text-[var(--muted)]">
          Ranked by hook strength, emotion, clarity, and short-form potential.
        </p>
        {video ? (
          <p className="mt-3 break-all text-xs text-[var(--muted)]">
            Project: {video.youtube_url}
          </p>
        ) : null}
      </div>

      {videoId && !video ? (
        <Card className="py-12 text-center">
          <p className="text-sm text-red-600">Video not found, or you do not have access to it.</p>
          <Button className="mt-6" href="/dashboard/projects" variant="secondary">
            Back to projects
          </Button>
        </Card>
      ) : null}

      {!videoId ? (
        <Card className="py-12 text-center">
          <p className="text-sm text-[var(--ink)]">Choose a project first.</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Moments are attached to a saved video project.</p>
          <Button className="mt-6" href="/dashboard/projects" variant="secondary">
            View projects
          </Button>
        </Card>
      ) : null}

      {error ? (
        <p className="text-sm text-red-600">Failed to load moments. Please refresh and try again.</p>
      ) : null}

      {video && moments?.length === 0 ? (
        <Card className="py-12 text-center">
          <Badge tone="neutral">{video.status}</Badge>
          <p className="mt-4 text-sm text-[var(--ink)]">No AI moments yet. Analyze this video first.</p>
          <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-[var(--muted)]">
            Paste the transcript on the analyze page and Zen Clip will ask Gemini to find short-form candidates.
          </p>
          <Button className="mt-6" href={`/dashboard/analyze?videoId=${video.id}`} variant="secondary">
            Back to analyze
          </Button>
        </Card>
      ) : null}

      {moments && moments.length > 0 ? (
        <div className="grid gap-5 border-t border-[var(--border)] pt-7 md:grid-cols-2 xl:grid-cols-3">
          {moments.map((moment) => (
            <Card className="grid gap-4" key={moment.id}>
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-sm font-medium text-[var(--ink)]">{moment.title}</h2>
                <Badge tone="accent">{moment.viral_score}</Badge>
              </div>
              <p className="font-mono text-[10px] text-[var(--muted)]">
                {moment.start} - {moment.end} ({moment.duration})
              </p>
              <p className="text-xs leading-5 text-[var(--muted)]">{moment.reason}</p>
              {moment.transcript_excerpt ? (
                <p className="rounded-md border border-[var(--border)] bg-white p-3 text-xs leading-5 text-[var(--muted)]">
                  {moment.transcript_excerpt}
                </p>
              ) : null}
              <p className="rounded-md bg-[var(--surface-muted)] p-3 text-xs leading-5">
                {moment.suggested_caption}
              </p>
              {moment.hashtags.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {moment.hashtags.map((hashtag) => (
                    <Badge key={hashtag}>#{hashtag}</Badge>
                  ))}
                </div>
              ) : null}
              <div className="flex flex-wrap gap-2">
                {moment.platforms.map((platform) => (
                  <Badge key={platform}>{platform}</Badge>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Link
                  className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-center text-xs font-medium hover:bg-[var(--surface-muted)]"
                  href={`/dashboard/editor?momentId=${moment.id}`}
                >
                  Preview
                </Link>
                <Link
                  className="rounded-md border border-[var(--border)] bg-white px-3 py-2 text-center text-xs font-medium hover:bg-[var(--surface-muted)]"
                  href={`/dashboard/editor?momentId=${moment.id}`}
                >
                  Edit
                </Link>
                <Link
                  className="rounded-md bg-[var(--accent)] px-3 py-2 text-center text-xs font-medium text-white hover:bg-[var(--accent-strong)]"
                  href={`/dashboard/success?momentId=${moment.id}`}
                >
                  Generate
                </Link>
              </div>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}
