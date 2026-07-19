import { createClient } from "@supabase/supabase-js";

let client: ReturnType<typeof createClient> | null = null;

function readEnv(name: "VITE_SUPABASE_URL" | "VITE_SUPABASE_ANON_KEY") {
  const viteValue = typeof import.meta !== "undefined" ? import.meta.env?.[name] : undefined;
  const nodeValue = typeof process !== "undefined" ? process.env[name] : undefined;

  return viteValue || nodeValue;
}

export function getSupabaseClient() {
  const supabaseUrl = readEnv("VITE_SUPABASE_URL");
  const supabaseAnonKey = readEnv("VITE_SUPABASE_ANON_KEY");

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.",
    );
  }

  client ??= createClient(supabaseUrl, supabaseAnonKey);
  return client;
}
