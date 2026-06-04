import { NextRequest, NextResponse } from "next/server";
import { detectViralMoments } from "@/src/lib/gemini";
import { isMissingColumnError } from "@/src/lib/supabase-errors";
import { createServerClient } from "@/src/lib/supabase/server";
import type { Database } from "@/src/lib/database.types";
import type { AnalyzeMomentsRequest } from "@/src/lib/types";

const MIN_TRANSCRIPT_LENGTH = 200;
const MAX_TRANSCRIPT_LENGTH = 60000;

type MomentInsert = Database["public"]["Tables"]["moments"]["Insert"];

type RouteContext = {
  params: Promise<{ videoId?: string }>;
};

function jsonError(message: string, status: number, code?: string) {
  return NextResponse.json({ error: message, code }, { status });
}

function getTranscript(body: unknown) {
  if (!body || typeof body !== "object") {
    return "";
  }

  return typeof (body as AnalyzeMomentsRequest).transcript === "string"
    ? (body as AnalyzeMomentsRequest).transcript.trim()
    : "";
}

async function updateVideoStatus(
  supabase: Awaited<ReturnType<typeof createServerClient>>,
  videoId: string,
  status: Database["public"]["Tables"]["videos"]["Row"]["status"],
) {
  const { error } = await supabase.from("videos").update({ status }).eq("id", videoId);

  if (!isMissingColumnError(error, "status")) {
    return error;
  }

  return null;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { videoId } = await context.params;

  if (!videoId) {
    return jsonError("Missing video ID.", 400, "missing_video_id");
  }

  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return jsonError("You must be signed in to analyze this video.", 401, "unauthenticated");
  }

  const { data: video, error: videoError } = await supabase
    .from("videos")
    .select("id")
    .eq("id", videoId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (videoError) {
    return jsonError(videoError.message, 500, "video_lookup_failed");
  }

  if (!video) {
    return jsonError("Video not found, or you do not have access to it.", 404, "video_not_found");
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return jsonError("Request body must be valid JSON.", 400, "invalid_json_body");
  }

  const transcript = getTranscript(body);

  if (!transcript) {
    return jsonError("Transcript is required.", 400, "missing_transcript");
  }

  if (transcript.length < MIN_TRANSCRIPT_LENGTH) {
    return jsonError(
      `Transcript is too short. Paste at least ${MIN_TRANSCRIPT_LENGTH} characters.`,
      400,
      "transcript_too_short",
    );
  }

  if (transcript.length > MAX_TRANSCRIPT_LENGTH) {
    return jsonError(
      `Transcript is too long. Keep it under ${MAX_TRANSCRIPT_LENGTH.toLocaleString()} characters.`,
      400,
      "transcript_too_long",
    );
  }

  await updateVideoStatus(supabase, videoId, "analyzing");

  let analysis;

  try {
    analysis = await detectViralMoments(transcript);
  } catch (error) {
    await updateVideoStatus(supabase, videoId, "failed");
    return jsonError(
      error instanceof Error ? error.message : "Gemini analysis failed.",
      502,
      "gemini_error",
    );
  }

  const rows: MomentInsert[] = analysis.moments.map((moment) => ({
    video_id: videoId,
    user_id: user.id,
    title: moment.title,
    start: moment.start_time,
    end: moment.end_time,
    duration: `${moment.duration}s`,
    viral_score: moment.viral_score,
    reason: moment.reason,
    suggested_caption: moment.suggested_caption,
    hashtags: moment.hashtags,
    platforms: moment.platforms.length > 0 ? moment.platforms : ["Shorts"],
    transcript_excerpt: moment.transcript_excerpt,
  }));

  let insertResponse = await supabase
    .from("moments")
    .insert(rows)
    .select("id, title, start, end, duration, viral_score, reason, suggested_caption, hashtags, platforms, transcript_excerpt");

  if (
    isMissingColumnError(insertResponse.error, "hashtags") ||
    isMissingColumnError(insertResponse.error, "transcript_excerpt")
  ) {
    const fallbackRows = rows.map((row) => ({
      video_id: row.video_id,
      user_id: row.user_id,
      title: row.title,
      start: row.start,
      end: row.end,
      duration: row.duration,
      viral_score: row.viral_score,
      reason: row.reason,
      suggested_caption: row.suggested_caption,
      platforms: row.platforms,
    }));

    insertResponse = await supabase
      .from("moments")
      .insert(fallbackRows)
      .select("id, title, start, end, duration, viral_score, reason, suggested_caption, platforms");
  }

  if (insertResponse.error) {
    await updateVideoStatus(supabase, videoId, "failed");
    return jsonError(insertResponse.error.message, 500, "supabase_insert_failed");
  }

  await updateVideoStatus(supabase, videoId, "ready");

  return NextResponse.json({
    moments: insertResponse.data ?? [],
  });
}
