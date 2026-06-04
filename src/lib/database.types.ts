export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type VideoStatus = "pending" | "analyzing" | "ready" | "failed";
export type ClipStatus = "queued" | "analyzing" | "ready" | "generated" | "failed";

export type Database = {
  public: {
    Tables: {
      videos: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          channel: string;
          duration: string;
          youtube_url: string;
          thumbnail_url: string | null;
          status: VideoStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title?: string;
          channel?: string;
          duration?: string;
          youtube_url: string;
          thumbnail_url?: string | null;
          status?: VideoStatus;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["videos"]["Insert"]>;
        Relationships: [];
      };
      moments: {
        Row: {
          id: string;
          video_id: string;
          user_id: string;
          title: string;
          start: string;
          end: string;
          duration: string;
          viral_score: number;
          reason: string;
          suggested_caption: string;
          hashtags: string[];
          platforms: string[];
          transcript_excerpt: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          video_id: string;
          user_id: string;
          title: string;
          start: string;
          end: string;
          duration: string;
          viral_score: number;
          reason: string;
          suggested_caption: string;
          hashtags?: string[];
          platforms?: string[];
          transcript_excerpt?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["moments"]["Insert"]>;
        Relationships: [];
      };
      clips: {
        Row: {
          id: string;
          video_id: string;
          moment_id: string;
          user_id: string;
          duration: string;
          format: string;
          quality: string;
          subtitles_enabled: boolean;
          status: ClipStatus;
          expires_at: string | null;
          download_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          video_id: string;
          moment_id: string;
          user_id: string;
          duration?: string;
          format?: string;
          quality?: string;
          subtitles_enabled?: boolean;
          status?: ClipStatus;
          expires_at?: string | null;
          download_url?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["clips"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
};
