import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvFile(path: string) {
  if (!existsSync(path)) return;

  const lines = readFileSync(path, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separator = trimmed.indexOf("=");
    if (separator === -1) continue;

    const key = trimmed.slice(0, separator).trim();
    const value = trimmed
      .slice(separator + 1)
      .trim()
      .replace(/^["']|["']$/g, "");

    process.env[key] ??= value;
  }
}

loadEnvFile(resolve(process.cwd(), ".env.local"));
loadEnvFile(resolve(process.cwd(), ".env"));

const [{ STORIES }, { getSupabaseClient }] = await Promise.all([
  import("../src/data/stories"),
  import("../src/lib/supabase/client"),
]);

const supabase = getSupabaseClient();

let inserted = 0;
let skipped = 0;

for (const story of STORIES) {
  const { data: existing, error: findError } = await supabase
    .from("stories")
    .select("id")
    .eq("name", story.name)
    .eq("city", story.city)
    .eq("state", story.state)
    .eq("story", story.story)
    .maybeSingle();

  if (findError) {
    throw new Error(`Could not check existing story "${story.name}": ${findError.message}`);
  }

  if (existing) {
    skipped++;
    continue;
  }

  const { error: insertError } = await supabase.from("stories").insert({
    name: story.name,
    city: story.city,
    state: story.state,
    dream: story.dream,
    story: story.story,
    anonymous: story.anonymous ?? false,
  });

  if (insertError) {
    throw new Error(`Could not insert story "${story.name}": ${insertError.message}`);
  }

  inserted++;
}

console.log(`Inserted ${inserted} stories`);
console.log(`Skipped ${skipped} existing stories`);
