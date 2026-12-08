import { createBrowserClient } from "@supabase/ssr";
import { requireSupabasePublicEnv } from "@/lib/env";

export function createClient() {
  return createBrowserClient(
    requireSupabasePublicEnv("NEXT_PUBLIC_SUPABASE_URL"),
    requireSupabasePublicEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY"),
  );
}
