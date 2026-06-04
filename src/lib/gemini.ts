import type { AnalyzeMomentsResponse, GeminiMomentCandidate } from "@/src/lib/types";

const GEMINI_MODEL = "gemini-3.5-flash";
const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

type GeminiGenerateContentResponse = {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    message?: string;
  };
};

function getGeminiApiKey() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  return apiKey;
}

function clampScore(value: unknown) {
  const score = typeof value === "number" ? value : Number(value);

  if (!Number.isFinite(score)) {
    return 0;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
}

function cleanString(value: unknown, fallback = "") {
  return typeof value === "string" ? value.trim() : fallback;
}

function cleanStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 8);
}

function cleanDuration(value: unknown) {
  const duration = typeof value === "number" ? value : Number(value);

  if (!Number.isFinite(duration)) {
    return 30;
  }

  return Math.max(1, Math.min(120, Math.round(duration)));
}

function sanitizeMoment(value: unknown): GeminiMomentCandidate | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const record = value as Record<string, unknown>;
  const title = cleanString(record.title);
  const reason = cleanString(record.reason);
  const suggestedCaption = cleanString(record.suggested_caption);
  const transcriptExcerpt = cleanString(record.transcript_excerpt);

  if (!title || !reason || !suggestedCaption || !transcriptExcerpt) {
    return null;
  }

  return {
    title: title.slice(0, 120),
    start_time: cleanString(record.start_time, "00:00:00"),
    end_time: cleanString(record.end_time, "00:00:30"),
    duration: cleanDuration(record.duration),
    viral_score: clampScore(record.viral_score),
    reason: reason.slice(0, 700),
    suggested_caption: suggestedCaption.slice(0, 280),
    hashtags: cleanStringArray(record.hashtags).map((tag) => tag.replace(/^#/, "")),
    platforms: cleanStringArray(record.platforms).filter((platform) =>
      ["TikTok", "Shorts", "Reels"].includes(platform),
    ),
    transcript_excerpt: transcriptExcerpt.slice(0, 1000),
  };
}

function extractText(response: GeminiGenerateContentResponse) {
  return response.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();
}

function parseGeminiJson(text: string): AnalyzeMomentsResponse {
  let parsed: unknown;

  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error("Gemini returned invalid JSON.");
  }

  if (!parsed || typeof parsed !== "object" || !Array.isArray((parsed as { moments?: unknown }).moments)) {
    throw new Error("Gemini JSON did not include a moments array.");
  }

  const moments = (parsed as { moments: unknown[] }).moments
    .map(sanitizeMoment)
    .filter((moment): moment is GeminiMomentCandidate => moment !== null)
    .slice(0, 8);

  if (moments.length === 0) {
    throw new Error("Gemini did not return any usable moments.");
  }

  return { moments };
}

function buildPrompt(transcript: string) {
  return `You are an expert short-form video strategist for Zen Clip.

Analyze the transcript below and identify 5 to 8 potentially viral moments.

Score each candidate using:
- hook strength
- emotional intensity
- surprise, funny, controversial, or educational value
- clarity without full video context
- short-form suitability
- retention potential
- caption quality

Rules:
- Prefer clips between 15 and 60 seconds.
- Avoid moments that require too much context.
- Output only valid JSON. Do not use markdown.
- Use timestamps from the transcript if available. If timestamps are not available, estimate timestamps conservatively.
- Use platform values only from: TikTok, Shorts, Reels.

Return this exact JSON shape:
{
  "moments": [
    {
      "title": "Short clear title",
      "start_time": "00:02:13",
      "end_time": "00:02:47",
      "duration": 34,
      "viral_score": 87,
      "reason": "Why this moment could work as a short-form clip.",
      "suggested_caption": "Short caption text",
      "hashtags": ["tag1", "tag2"],
      "platforms": ["TikTok", "Shorts", "Reels"],
      "transcript_excerpt": "Relevant transcript excerpt"
    }
  ]
}

Transcript:
${transcript}`;
}

export async function detectViralMoments(transcript: string): Promise<AnalyzeMomentsResponse> {
  const response = await fetch(GEMINI_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": getGeminiApiKey(),
    },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: buildPrompt(transcript) }],
        },
      ],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.35,
      },
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as GeminiGenerateContentResponse;

  if (!response.ok) {
    throw new Error(payload.error?.message ?? "Gemini API request failed.");
  }

  const text = extractText(payload);

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  return parseGeminiJson(text);
}
