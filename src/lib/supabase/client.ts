import { createBrowserClient as _createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/src/lib/database.types";

// Singleton browser client — safe to call multiple times in Client Components.
let _client: ReturnType<typeof _createBrowserClient<Database>> | null = null;

export function getSupabaseBrowserClient() {
  if (!_client) {
    _client = _createBrowserClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    );
  }
  return _client;
}
