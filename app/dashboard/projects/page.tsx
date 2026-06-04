import Link from "next/link";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { isMissingColumnError } from "@/src/lib/supabase-errors";
import { createServerClient } from "@/src/lib/supabase/server";
import type { Database, VideoStatus } from "@/src/lib/database.types";

type ProjectVideo = Pick<Database["public"]["Tables"]["videos"]["Row"], "id" | "youtube_url" | "created_at"> & {
  status: VideoStatus;
};

function statusTone(status: VideoStatus): "accent" | "neutral" {
  return status === "ready" ? "accent" : "neutral";
}

export default async function ProjectsPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="grid gap-4">
        <h1 className="text-2xl font-medium">Projects</h1>
        <p className="text-sm text-red-600">Not authenticated. Please sign in again.</p>
      </div>
    );
  }

  let videosResponse = await supabase
    .from("videos")
    .select("id, youtube_url, status, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (isMissingColumnError(videosResponse.error, "status")) {
    const fallbackResponse = await supabase
      .from("videos")
      .select("id, youtube_url, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    videosResponse = {
      ...fallbackResponse,
      data: fallbackResponse.data?.map((video) => ({
        ...video,
        status: "pending" as VideoStatus,
      })),
    } as typeof videosResponse;
  }

  const videos = (videosResponse.data ?? []) as ProjectVideo[];
  const error = videosResponse.error;

  if (error) {
    return (
      <div className="grid gap-4">
        <h1 className="text-2xl font-medium">Projects</h1>
        <p className="text-sm text-red-600">Failed to load projects: {error.message}</p>
        {error.code ? (
          <p className="text-xs text-[var(--muted)]">Supabase code: {error.code}</p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium">Projects</h1>
          <p className="mt-1 text-xs text-[var(--muted)]">All videos you&apos;ve submitted for analysis.</p>
        </div>
        <Button href="/dashboard/new">New Clip</Button>
      </div>

      {videos.length === 0 ? (
        <Card className="py-16 text-center">
          <p className="text-sm text-[var(--ink)]">No projects yet.</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Analyze a YouTube video to get started.</p>
          <Button href="/dashboard/new" className="mt-6" variant="secondary">
            Analyze a video
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4">
          {videos.map((video) => (
            <Card key={video.id} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-[var(--ink)]">
                  {video.youtube_url}
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <Badge tone={statusTone(video.status)}>
                    {video.status}
                  </Badge>
                  <span className="text-[11px] text-[var(--muted)]">
                    {new Date(video.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <Link
                href={`/dashboard/analyze?videoId=${video.id}`}
                className="shrink-0 rounded-md border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition hover:bg-[var(--surface-muted)]"
              >
                Open/analyze
              </Link>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
