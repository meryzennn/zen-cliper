import { NewClipForm } from "@/src/components/new-clip-form";

export default function NewClipPage() {
  return (
    <div className="mx-auto grid max-w-2xl gap-6">
      <div>
        <h1 className="text-2xl font-medium text-[var(--ink)]">New Clip</h1>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Paste a YouTube link and create a saved Zen Clip project.
        </p>
      </div>
      <NewClipForm />
    </div>
  );
}
