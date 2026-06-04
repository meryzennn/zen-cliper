import { Badge } from "@/src/components/ui/badge";
import { Card } from "@/src/components/ui/card";
import { Select } from "@/src/components/ui/select";
import { createServerClient } from "@/src/lib/supabase/server";

export default async function SettingsPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const name: string = user?.user_metadata?.full_name ?? user?.user_metadata?.name ?? "";
  const email: string = user?.email ?? "";
  const avatar: string = user?.user_metadata?.avatar_url ?? "";
  const initials = name
    ? name
        .split(" ")
        .map((part: string) => part[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : email.slice(0, 2).toUpperCase() || "ZC";

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-4xl font-medium">Settings</h1>
        <p className="mt-2 text-xs text-[var(--muted)]">
          Manage your account details, default generation styles, and review usage limits.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <h2 className="text-base font-medium">Account Profile</h2>
          <div className="mt-5 flex items-center gap-4">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[var(--ink)]">
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={name || "Google account avatar"}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                  src={avatar}
                />
              ) : (
                <span className="grid h-full w-full place-items-center text-xs font-semibold text-white">
                  {initials}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate font-medium">{name || "No display name"}</p>
              <p className="truncate text-xs text-[var(--muted)]">{email || "No email available"}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge tone="accent">{user?.app_metadata?.provider ?? "google"}</Badge>
                <Badge>{user?.email_confirmed_at ? "Email verified" : "Email not verified"}</Badge>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-medium">Subtitle Styling Presets</h2>
          <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
            Configure the default typography and layout for future AI-generated subtitles.
          </p>
          <div className="mt-5 grid gap-4">
            <Select
              defaultValue="Hanken Grotesk (Brand Default)"
              label="Primary Font Family"
              options={["Hanken Grotesk (Brand Default)", "Inter", "Arial", "Montserrat"]}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <Select defaultValue="Medium" label="Base Size" options={["Small", "Medium", "Large"]} />
              <Select defaultValue="Bottom Center" label="Screen Position" options={["Bottom Center", "Top", "Center"]} />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-base font-medium">Data Retention Policies</h2>
          <dl className="mt-5 grid gap-4 text-sm">
            <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
              <dt className="text-[var(--muted)]">Temp source video</dt>
              <dd className="font-semibold">delete after 1 hour</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
              <dt className="text-[var(--muted)]">Final generated clip</dt>
              <dd className="font-semibold">keep for 24 hours unless saved</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--muted)]">Saved clips</dt>
              <dd className="font-semibold">keep until manually deleted</dd>
            </div>
          </dl>
        </Card>

        <Card>
          <h2 className="text-base font-medium">Current Cycle Usage</h2>
          <dl className="mt-5 grid gap-4 text-sm">
            <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
              <dt className="text-[var(--muted)]">Clips generated this month</dt>
              <dd className="font-semibold">0</dd>
            </div>
            <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
              <dt className="text-[var(--muted)]">Storage used</dt>
              <dd className="font-semibold">0 MB</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--muted)]">AI analysis used</dt>
              <dd className="font-semibold">0 minutes</dd>
            </div>
          </dl>
        </Card>
      </div>
    </div>
  );
}
