import type { SubtitleStyle } from "@/src/lib/types";

export function VideoPreview({ subtitleStyle }: { subtitleStyle?: SubtitleStyle }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[#282625]">
      <div className="relative aspect-[9/16] max-h-[680px] min-h-[420px] w-full bg-[linear-gradient(160deg,#1f1d1d,#7a3e29_58%,#d97757)] sm:aspect-video">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.28),transparent_28%)]" />
        <div className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white">
          Creator Channel
        </div>
        <div className="absolute inset-x-6 bottom-16">
          <p className="mx-auto max-w-xl rounded-xl bg-black/50 px-4 py-3 text-center text-2xl font-bold leading-tight text-white shadow-lg">
            {subtitleStyle?.enabled === false
              ? "Preview frame"
              : "Most creators lose the viewer before the idea even starts."}
          </p>
        </div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-full bg-black/35 p-2 text-white">
          <span className="h-2 w-2 rounded-full bg-white" />
          <span className="h-1 flex-1 rounded-full bg-white/30">
            <span className="block h-1 w-1/3 rounded-full bg-white" />
          </span>
          <span className="text-xs">0:26</span>
        </div>
      </div>
    </div>
  );
}
