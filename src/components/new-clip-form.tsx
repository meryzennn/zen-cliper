"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Select } from "@/src/components/ui/select";
import { Toggle } from "@/src/components/ui/toggle";
import { isMissingColumnError } from "@/src/lib/supabase-errors";
import { getSupabaseBrowserClient } from "@/src/lib/supabase/client";

function isValidYouTubeUrl(value: string): boolean {
  try {
    const url = new URL(value);
    const validHosts = ["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"];

    if (!validHosts.includes(url.hostname)) {
      return false;
    }

    if (url.hostname === "youtu.be") {
      return url.pathname.length > 1;
    }

    return Boolean(url.searchParams.get("v"));
  } catch {
    return false;
  }
}

export function NewClipForm() {
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const supabase = getSupabaseBrowserClient();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedUrl = youtubeUrl.trim();

    if (!trimmedUrl) {
      setError("Please enter a YouTube URL.");
      return;
    }

    if (!isValidYouTubeUrl(trimmedUrl)) {
      setError("That does not look like a valid YouTube URL.");
      return;
    }

    setLoading(true);

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      setError("You need to sign in with Google before creating a project.");
      setLoading(false);
      return;
    }

    const newVideo = {
      user_id: user.id,
      title: "",
      channel: "",
      duration: "",
      youtube_url: trimmedUrl,
    };

    let { data: video, error: insertError } = await supabase
      .from("videos")
      .insert({
        ...newVideo,
        status: "pending",
      })
      .select("id")
      .single();

    if (isMissingColumnError(insertError, "status")) {
      const fallbackResponse = await supabase
        .from("videos")
        .insert(newVideo)
        .select("id")
        .single();

      video = fallbackResponse.data;
      insertError = fallbackResponse.error;
    }

    if (insertError || !video) {
      setError(insertError?.message ?? "Could not save this video project. Please try again.");
      setLoading(false);
      return;
    }

    router.push(`/dashboard/analyze?videoId=${video.id}`);
  }

  return (
    <Card className="p-7">
      <form className="grid gap-6" onSubmit={handleSubmit}>
        <div className="grid gap-2">
          <label className="text-xs font-medium text-[var(--ink)]" htmlFor="youtube-url">
            YouTube URL
          </label>
          <Input
            disabled={loading}
            id="youtube-url"
            onChange={(event) => setYoutubeUrl(event.target.value)}
            placeholder="https://youtube.com/watch?v=..."
            value={youtubeUrl}
          />
          {error ? <p className="text-[11px] text-red-600">{error}</p> : null}
        </div>

        <div>
          <p className="mb-3 text-xs font-medium text-[var(--ink)]">Options</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-3">
              <Toggle defaultChecked disabled={loading} label="Subtitles" />
            </div>
            <Select defaultValue="MP4" disabled={loading} label="Format" options={["MP4"]} />
            <Select defaultValue="9:16 (Shorts)" disabled={loading} label="Output Ratio" options={["9:16 (Shorts)", "1:1", "16:9"]} />
            <Select defaultValue="720p Compressed" disabled={loading} label="Quality" options={["720p Compressed"]} />
          </div>
        </div>

        <div className="grid gap-3 pt-2">
          <Button className="w-full" disabled={loading} type="submit">
            {loading ? "Saving..." : "Analyze Video"}
          </Button>
          <p className="text-center text-[11px] text-[var(--muted)]">
            Only analyze videos you own or have permission to use.
          </p>
        </div>
      </form>
    </Card>
  );
}
