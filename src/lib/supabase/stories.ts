import type { Dream } from "@/data/dreams";
import type { Story } from "@/data/stories";
import { formatStoryTimestamp } from "@/lib/story-time";
import { getSupabaseClient } from "@/lib/supabase/client";

export type NewStory = Omit<Story, "id" | "sharedAt">;

interface StoryRow {
  id: string;
  name: string;
  city: string;
  state: string;
  dream: Dream;
  story: string;
  anonymous: boolean | null;
  created_at: string;
}

const STORY_COLUMNS = "id,name,city,state,dream,story,anonymous,created_at";

function toStory(row: StoryRow): Story {
  return {
    id: row.id,
    name: row.name,
    city: row.city,
    state: row.state,
    dream: row.dream,
    story: row.story,
    anonymous: row.anonymous ?? false,
    sharedAt: formatStoryTimestamp(row.created_at),
  };
}

export async function fetchStories() {
  const { data, error } = await getSupabaseClient()
    .from("stories")
    .select(STORY_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);

  return ((data ?? []) as StoryRow[]).map(toStory);
}

export async function createStory(story: NewStory) {
  const { data, error } = await getSupabaseClient()
    .from("stories")
    .insert({
      name: story.name,
      city: story.city,
      state: story.state,
      dream: story.dream,
      story: story.story,
      anonymous: story.anonymous ?? false,
    })
    .select(STORY_COLUMNS)
    .single();

  if (error) throw new Error(error.message);
  if (!data) throw new Error("Supabase did not return the submitted story.");

  return toStory(data as StoryRow);
}
