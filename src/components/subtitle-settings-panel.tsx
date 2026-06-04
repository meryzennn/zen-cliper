import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Select } from "@/src/components/ui/select";
import { Toggle } from "@/src/components/ui/toggle";

export function SubtitleSettingsPanel() {
  return (
    <Card className="grid gap-6">
      <div>
        <h2 className="text-lg font-semibold text-[var(--ink)]">Subtitle settings</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">Tune the preview before final rendering.</p>
      </div>
      <Toggle defaultChecked label="Subtitle" />
      <Select
        defaultValue="Hanken Grotesk"
        label="Font family"
        options={["Hanken Grotesk", "Inter", "Arial", "Montserrat"]}
      />
      <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
        Text size
        <input
          aria-label="Text size"
          className="accent-[var(--accent)]"
          defaultValue={42}
          max="64"
          min="24"
          type="range"
        />
      </label>
      <Select defaultValue="Bold" label="Text weight" options={["Regular", "Medium", "Bold"]} />
      <Select defaultValue="Bottom" label="Position" options={["Top", "Center", "Bottom"]} />
      <Select
        defaultValue="Clean"
        label="Style preset"
        options={["Clean", "Bold", "Podcast", "Gaming", "Minimal"]}
      />
      <div className="grid gap-4 border-t border-[var(--border)] pt-5">
        <Toggle defaultChecked label="Stroke outline" />
        <Toggle label="Background box" />
      </div>
      <div className="grid gap-3 border-t border-[var(--border)] pt-5">
        <h3 className="text-sm font-semibold text-[var(--ink)]">Output settings</h3>
        <Select defaultValue="9:16" label="Aspect ratio" options={["9:16", "1:1", "16:9"]} />
        <Select defaultValue="MP4" label="Format" options={["MP4"]} />
        <Select defaultValue="720p compressed" label="Quality" options={["720p compressed"]} />
      </div>
      <div className="flex flex-wrap gap-3">
        <Button href="/dashboard/success">Generate Final Clip</Button>
        <Button href="/dashboard/moments" variant="secondary">
          Back to moments
        </Button>
      </div>
    </Card>
  );
}
