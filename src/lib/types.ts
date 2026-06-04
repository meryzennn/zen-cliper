export type OutputRatio = "9:16" | "1:1" | "16:9";

export type ClipStatus = "queued" | "analyzing" | "ready" | "generated" | "failed";

export type User = {
  id: string;
  name: string;
  email: string;
  avatarInitials: string;
  plan: "Free" | "Pro";
};

export type Video = {
  id: string;
  title: string;
  channel: string;
  duration: string;
  url: string;
  thumbnailLabel: string;
};

export type Moment = {
  id: string;
  title: string;
  start: string;
  end: string;
  duration: string;
  viralScore: number;
  reason: string;
  suggestedCaption: string;
  platforms: Array<"TikTok" | "Shorts" | "Reels">;
};

export type Clip = {
  id: string;
  videoId: string;
  momentId: string;
  duration: string;
  format: "MP4";
  quality: "720p compressed" | "1080p";
  subtitlesEnabled: boolean;
  status: ClipStatus;
  expiresAt: string;
};

export type JobLog = {
  id: string;
  level: "OK" | "AI" | "DONE";
  message: string;
  timestamp: string;
};

export type SubtitleStyle = {
  enabled: boolean;
  fontFamily: "Inter" | "Hanken Grotesk" | "Arial" | "Montserrat";
  size: number;
  weight: "Regular" | "Medium" | "Bold";
  position: "Top" | "Center" | "Bottom";
  preset: "Clean" | "Bold" | "Podcast" | "Gaming" | "Minimal";
  stroke: boolean;
  backgroundBox: boolean;
};

export type GeminiMomentCandidate = {
  title: string;
  start_time: string;
  end_time: string;
  duration: number;
  viral_score: number;
  reason: string;
  suggested_caption: string;
  hashtags: string[];
  platforms: string[];
  transcript_excerpt: string;
};

export type AnalyzeMomentsRequest = {
  transcript: string;
};

export type AnalyzeMomentsResponse = {
  moments: GeminiMomentCandidate[];
};
